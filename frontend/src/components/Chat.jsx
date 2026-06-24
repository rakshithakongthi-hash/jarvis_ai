import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, MicOff, Trash2, Loader2 } from 'lucide-react'
import useStore from '../store/useStore'
import { useVoice } from '../hooks/useVoice'

// Markdown-like renderer for JARVIS responses
function MessageContent({ content }) {
  // Simple code block rendering
  const parts = content.split(/(```[\s\S]*?```)/g)
  return (
    <div className="whitespace-pre-wrap leading-relaxed">
      {parts.map((part, i) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).split('\n')
          const lang = lines[0]
          const code = lines.slice(1).join('\n')
          return (
            <pre key={i} className="my-2 p-3 rounded-lg text-xs font-mono overflow-x-auto"
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(0,229,255,0.15)', color: '#a0d8ef' }}>
              {lang && <div className="text-jarvis-muted text-[10px] mb-1">{lang}</div>}
              {code}
            </pre>
          )
        }
        // Bold **text**
        const boldParts = part.split(/(\*\*.*?\*\*)/g)
        return (
          <span key={i}>
            {boldParts.map((bp, j) => {
              if (bp.startsWith('**') && bp.endsWith('**')) {
                return <strong key={j} className="text-jarvis-primary font-semibold">{bp.slice(2, -2)}</strong>
              }
              return <span key={j}>{bp}</span>
            })}
          </span>
        )
      })}
    </div>
  )
}

// Typing cursor for streaming
function TypingCursor() {
  return (
    <motion.span
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear', times: [0, 0.45, 0.5, 0.95] }}
      className="inline-block w-[2px] h-3.5 ml-0.5 align-middle"
      style={{ background: '#00e5ff' }}
    />
  )
}

export default function Chat() {
  const { messages, isLoading, sendMessage, clearMessages, jarvisStatus } = useStore()
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  const { isListening, isSupported, startListening, stopListening } = useVoice()

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    setInput('')
    sendMessage(trimmed)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleVoice = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening((text, isInterim) => {
        setInput(text)
        if (!isInterim && text.trim()) {
          setTimeout(() => {
            sendMessage(text.trim())
            setInput('')
          }, 300)
        }
      })
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-jarvis-border shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-jarvis-success animate-pulse-glow" />
          <span className="font-mono text-xs text-jarvis-muted tracking-widest uppercase">
            JARVIS Chat Interface
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-jarvis-muted">
            {messages.length} msg{messages.length !== 1 ? 's' : ''}
          </span>
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="p-1 rounded text-jarvis-muted hover:text-jarvis-danger transition-colors"
              title="Clear conversation"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
        <AnimatePresence initial={false}>
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full gap-4 py-12"
            >
              <div className="text-center">
                <div className="font-display text-lg font-light text-jarvis-muted mb-2">
                  Good evening, Sir.
                </div>
                <div className="font-mono text-xs text-jarvis-muted/60 max-w-xs">
                  JARVIS is online and awaiting your instructions.
                  You may type or use voice input below.
                </div>
              </div>
              {/* Suggestion chips */}
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {[
                  'What can you do?',
                  'Tell me a joke, JARVIS',
                  'Help me write code',
                  'Explain quantum computing',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => { setInput(suggestion) }}
                    className="px-3 py-1.5 rounded-full text-[11px] font-sans transition-all duration-200 hover:scale-105"
                    style={{
                      background: 'rgba(0,229,255,0.06)',
                      border: '1px solid rgba(0,229,255,0.2)',
                      color: 'rgba(0,229,255,0.7)',
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className={`
                  flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold mt-1
                  ${msg.role === 'user'
                    ? 'bg-white/10 border border-white/20 text-white/70'
                    : 'border text-jarvis-primary'}
                `}
                  style={msg.role === 'assistant' ? {
                    background: 'rgba(0,229,255,0.1)',
                    border: '1px solid rgba(0,229,255,0.3)',
                    boxShadow: '0 0 8px rgba(0,229,255,0.2)',
                  } : {}}
                >
                  {msg.role === 'user' ? 'U' : 'J'}
                </div>

                {/* Bubble */}
                <div className={msg.role === 'user' ? 'message-bubble-user' : 'message-bubble-jarvis'}>
                  {msg.role === 'assistant'
                    ? <MessageContent content={msg.content} />
                    : <span className="whitespace-pre-wrap">{msg.content}</span>
                  }
                  {/* Show typing cursor for streaming */}
                  {msg.role === 'assistant' && i === messages.length - 1 && isLoading && (
                    <TypingCursor />
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>

        {/* Thinking indicator */}
        <AnimatePresence>
          {jarvisStatus === 'THINKING' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex gap-3 items-center"
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold"
                style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)' }}>
                J
              </div>
              <div className="flex gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm"
                style={{ background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.15)' }}>
                {[0, 0.2, 0.4].map((delay) => (
                  <motion.div
                    key={delay}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay }}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#00e5ff' }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="shrink-0 px-4 pb-4">
        <motion.div
          animate={{
            borderColor: isFocused
              ? 'rgba(0,229,255,0.6)'
              : isListening
              ? 'rgba(0,255,136,0.6)'
              : 'rgba(0,229,255,0.2)',
            boxShadow: isFocused
              ? '0 0 16px rgba(0,229,255,0.25), inset 0 0 8px rgba(0,229,255,0.05)'
              : 'none',
          }}
          className="flex items-end gap-3 px-4 py-3 rounded-2xl"
          style={{ background: 'rgba(10,21,32,0.8)', border: '1px solid rgba(0,229,255,0.2)' }}
        >
          {/* Voice button */}
          <motion.button
            onClick={handleVoice}
            whileTap={{ scale: 0.9 }}
            disabled={!isSupported}
            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 relative"
            style={{
              background: isListening ? 'rgba(0,255,136,0.2)' : 'rgba(0,229,255,0.1)',
              border: `1px solid ${isListening ? 'rgba(0,255,136,0.5)' : 'rgba(0,229,255,0.3)'}`,
            }}
            title={isSupported ? (isListening ? 'Stop listening' : 'Voice input') : 'Voice not supported'}
          >
            {isListening ? (
              <>
                <MicOff size={14} className="text-jarvis-success" />
                {/* Ripple */}
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 rounded-full"
                  style={{ border: '1px solid rgba(0,255,136,0.5)' }}
                />
              </>
            ) : (
              <Mic size={14} className={isSupported ? 'text-jarvis-primary' : 'text-jarvis-muted'} />
            )}
          </motion.button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isListening ? 'Listening...' : 'Ask JARVIS anything, Sir...'}
            rows={1}
            disabled={isLoading}
            className="input-jarvis flex-1 resize-none overflow-hidden leading-relaxed py-0.5"
            style={{
              minHeight: '24px',
              maxHeight: '120px',
            }}
            onInput={(e) => {
              e.target.style.height = 'auto'
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
            }}
          />

          {/* Send button */}
          <motion.button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            whileTap={{ scale: 0.9 }}
            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-30"
            style={{
              background: input.trim() && !isLoading
                ? 'rgba(0,229,255,0.2)'
                : 'rgba(0,229,255,0.06)',
              border: '1px solid rgba(0,229,255,0.4)',
              boxShadow: input.trim() && !isLoading ? '0 0 10px rgba(0,229,255,0.3)' : 'none',
            }}
          >
            {isLoading
              ? <Loader2 size={14} className="text-jarvis-primary animate-spin" />
              : <Send size={13} className="text-jarvis-primary" />
            }
          </motion.button>
        </motion.div>
        <div className="text-center mt-1.5">
          <span className="font-mono text-[9px] text-jarvis-muted/50 tracking-widest">
            PRESS ENTER TO SEND — SHIFT+ENTER FOR NEW LINE
          </span>
        </div>
      </div>
    </div>
  )
}
