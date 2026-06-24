import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Dashboard from './components/Dashboard'
import AuthModal from './components/AuthModal'
import useStore from './store/useStore'
import { supabase } from './lib/supabase'

export default function App() {
  const { setUser, user, loadConversations } = useStore()
  const [authChecked, setAuthChecked] = useState(false)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    // Check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user)
        loadConversations()
      } else {
        setShowAuth(true)
      }
      setAuthChecked(true)
    })

    // Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user)
        setShowAuth(false)
        loadConversations()
      } else {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleAuthSuccess = () => {
    setShowAuth(false)
  }

  if (!authChecked) {
    // Boot screen
    return (
      <div className="fixed inset-0 bg-jarvis-dark flex flex-col items-center justify-center gap-6">
        <div className="bg-grid-overlay absolute inset-0" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border border-jarvis-primary/40 flex items-center justify-center animate-pulse-glow"
            style={{ boxShadow: '0 0 30px rgba(0,229,255,0.3)' }}>
            <span className="font-display font-bold text-2xl glow-text">J</span>
          </div>
          <div className="font-display text-xl glow-text tracking-[0.4em]">JARVIS AI</div>
          <div className="font-mono text-xs text-jarvis-muted tracking-widest animate-blink">
            INITIALIZING SYSTEMS...
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <AnimatePresence>
        {showAuth && (
          <AuthModal onSuccess={handleAuthSuccess} />
        )}
      </AnimatePresence>
      {!showAuth && <Dashboard />}
    </>
  )
}
