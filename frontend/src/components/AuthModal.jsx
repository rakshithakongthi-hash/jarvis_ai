import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Eye, EyeOff, Loader2, Mail, Lock, User, Shield } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AuthModal({ onSuccess }) {
  const [mode, setMode] = useState('login')  // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMsg('')
    setLoading(true)

    try {
      if (mode === 'signup') {
        const { error: err } = await supabase.auth.signUp({ email, password })
        if (err) throw err
        setSuccessMsg('Account created! Check your email to verify, or you can now log in.')
        setMode('login')
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password })
        if (err) throw err
        onSuccess?.()
      }
    } catch (err) {
      setError(err.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGuestMode = () => {
    // Allow using the app without auth (messages won't be saved)
    onSuccess?.()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-jarvis-dark">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-overlay" />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.06) 0%, transparent 70%)' }} />

      {/* Scan line */}
      <motion.div
        animate={{ y: ['-100%', '100vh'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(transparent, rgba(0,229,255,0.1), transparent)' }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-sm mx-4"
      >
        {/* Card */}
        <div className="glass-panel rounded-2xl p-8 relative overflow-hidden">
          {/* Corner markers */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-jarvis-primary/60" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-jarvis-primary/60" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-jarvis-primary/60" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-jarvis-primary/60" />

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{
                background: 'radial-gradient(circle, rgba(0,229,255,0.2) 0%, rgba(0,229,255,0.05) 100%)',
                border: '1px solid rgba(0,229,255,0.4)',
                boxShadow: '0 0 30px rgba(0,229,255,0.25)',
              }}
            >
              <Zap size={28} className="text-jarvis-primary" />
            </motion.div>
            <h1 className="font-display font-bold text-xl glow-text tracking-[0.3em] uppercase">
              JARVIS AI
            </h1>
            <p className="font-mono text-[10px] text-jarvis-muted tracking-widest mt-1">
              AUTHORIZATION REQUIRED
            </p>
          </div>

          {/* Mode tabs */}
          <div className="flex mb-6 p-1 rounded-lg" style={{ background: 'rgba(0,0,0,0.3)' }}>
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError('') }}
                className="flex-1 py-2 rounded-md font-mono text-xs tracking-widest uppercase transition-all duration-200"
                style={mode === m ? {
                  background: 'rgba(0,229,255,0.15)',
                  border: '1px solid rgba(0,229,255,0.3)',
                  color: '#00e5ff',
                  textShadow: '0 0 8px rgba(0,229,255,0.6)',
                } : { color: 'rgba(160,216,239,0.5)' }}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block font-mono text-[10px] text-jarvis-muted tracking-widest uppercase mb-1.5">
                Email
              </label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg"
                style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,229,255,0.2)' }}>
                <Mail size={13} className="text-jarvis-muted flex-shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  required
                  className="input-jarvis flex-1 text-sm"
                  style={{ background: 'transparent', outline: 'none', border: 'none' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block font-mono text-[10px] text-jarvis-muted tracking-widest uppercase mb-1.5">
                Password
              </label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg"
                style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,229,255,0.2)' }}>
                <Lock size={13} className="text-jarvis-muted flex-shrink-0" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="input-jarvis flex-1 text-sm"
                  style={{ background: 'transparent', outline: 'none', border: 'none' }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="text-jarvis-muted hover:text-jarvis-text transition-colors">
                  {showPass ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>

            {/* Error / Success */}
            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="px-3 py-2 rounded-lg font-mono text-xs"
                  style={{ background: 'rgba(255,34,102,0.1)', border: '1px solid rgba(255,34,102,0.3)', color: '#ff2266' }}>
                  ⚠ {error}
                </motion.div>
              )}
              {successMsg && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="px-3 py-2 rounded-lg font-mono text-xs"
                  style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)', color: '#00ff88' }}>
                  ✓ {successMsg}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-lg font-display font-semibold text-sm tracking-widest uppercase transition-all duration-200"
              style={{
                background: 'rgba(0,229,255,0.15)',
                border: '1px solid rgba(0,229,255,0.5)',
                color: '#00e5ff',
                boxShadow: '0 0 16px rgba(0,229,255,0.2)',
              }}
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin mx-auto" />
              ) : (
                mode === 'login' ? 'Authenticate' : 'Create Account'
              )}
            </motion.button>
          </form>

          {/* Guest mode */}
          <div className="mt-4 text-center">
            <button
              onClick={handleGuestMode}
              className="font-mono text-[10px] text-jarvis-muted/60 hover:text-jarvis-muted tracking-widest uppercase underline underline-offset-2 transition-colors"
            >
              Continue as Guest (no history saved)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
