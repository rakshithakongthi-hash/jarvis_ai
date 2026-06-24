import { create } from 'zustand'
import { supabase } from '../lib/supabase'

const useStore = create((set, get) => ({
  // ─── Auth ────────────────────────────────────────────────────────────
  user: null,
  setUser: (user) => set({ user }),

  // ─── Navigation ─────────────────────────────────────────────────────
  activePage: 'assistant',
  setActivePage: (page) => set({ activePage: page }),

  // ─── Chat ────────────────────────────────────────────────────────────
  messages: [],
  isLoading: false,
  jarvisStatus: 'IDLE',   // IDLE | LISTENING | THINKING | RESPONDING

  setJarvisStatus: (status) => set({ jarvisStatus: status }),

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  updateLastMessage: (content) =>
    set((state) => {
      const msgs = [...state.messages]
      if (msgs.length > 0 && msgs[msgs.length - 1].role === 'assistant') {
        msgs[msgs.length - 1] = { ...msgs[msgs.length - 1], content }
      }
      return { messages: msgs }
    }),

  clearMessages: () => set({ messages: [] }),

  // ─── Conversations ───────────────────────────────────────────────────
  conversations: [],
  currentConversationId: null,

  setCurrentConversationId: (id) => set({ currentConversationId: id }),

  loadConversations: async () => {
    const { user } = get()
    if (!user) return
    const { data } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (data) set({ conversations: data })
  },

  loadMessages: async (conversationId) => {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
    if (data) {
      set({
        messages: data.map((m) => ({ role: m.role, content: m.content })),
        currentConversationId: conversationId,
      })
    }
  },

  // ─── Send message ─────────────────────────────────────────────────────
  sendMessage: async (userContent) => {
    const { user, messages, currentConversationId } = get()

    // Build user message
    const userMsg = { role: 'user', content: userContent }
    set((state) => ({
      messages: [...state.messages, userMsg],
      isLoading: true,
      jarvisStatus: 'THINKING',
    }))

    // Create / get conversation in Supabase
    let convId = currentConversationId
    if (!convId && user) {
      const { data: conv } = await supabase
        .from('conversations')
        .insert({ user_id: user.id, title: userContent.slice(0, 60) })
        .select()
        .single()
      if (conv) {
        convId = conv.id
        set({ currentConversationId: convId })
      }
    }

    // Save user message to Supabase
    if (convId && user) {
      await supabase.from('messages').insert({
        conversation_id: convId,
        role: 'user',
        content: userContent,
      })
    }

    // Add empty assistant message placeholder
    set((state) => ({
      messages: [...state.messages, { role: 'assistant', content: '' }],
      jarvisStatus: 'RESPONDING',
    }))

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
      const allMessages = [...messages, userMsg]

      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: allMessages }),
      })

      if (!response.ok) throw new Error('API request failed')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const parsed = JSON.parse(line.slice(6))
              if (parsed.done) break
              if (parsed.content) {
                fullContent += parsed.content
                get().updateLastMessage(fullContent)
              }
            } catch (_) { /* skip malformed */ }
          }
        }
      }

      // Save assistant response to Supabase
      if (convId && user && fullContent) {
        await supabase.from('messages').insert({
          conversation_id: convId,
          role: 'assistant',
          content: fullContent,
        })
      }

      // Reload conversations sidebar
      if (user) get().loadConversations()

    } catch (err) {
      console.error('Chat error:', err)
      get().updateLastMessage('I apologise, Sir — it seems my systems encountered an error. Please try again.')
    } finally {
      set({ isLoading: false, jarvisStatus: 'IDLE' })
    }
  },

  // ─── Voice ──────────────────────────────────────────────────────────
  isListening: false,
  setListening: (v) => set({ isListening: v }),
}))

export default useStore
