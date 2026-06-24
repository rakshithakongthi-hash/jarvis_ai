import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Bot,
  History,
  Settings,
  Zap,
  ChevronRight,
  LogOut,
  User,
} from 'lucide-react'
import useStore from '../store/useStore'
import { supabase } from '../lib/supabase'

const NAV_ITEMS = [
  { id: 'home',      icon: LayoutDashboard, label: 'Home' },
  { id: 'assistant', icon: Bot,             label: 'Assistant' },
  { id: 'history',   icon: History,         label: 'History' },
  { id: 'settings',  icon: Settings,        label: 'Settings' },
]

export default function Sidebar() {
  const { activePage, setActivePage, user, conversations, loadMessages, setActivePage: nav } = useStore()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-16 lg:w-56 h-full flex flex-col glass-panel border-r border-jarvis-border relative z-10 shrink-0"
    >
      {/* Logo */}
      <div className="p-3 lg:p-4 border-b border-jarvis-border">
        <div className="flex items-center gap-3">
          {/* J icon */}
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle, rgba(0,229,255,0.25) 0%, rgba(0,229,255,0.05) 100%)',
                border: '1px solid rgba(0,229,255,0.5)',
                boxShadow: '0 0 16px rgba(0,229,255,0.3)',
              }}
            >
              <Zap size={18} className="text-jarvis-primary" />
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-jarvis-success animate-pulse-glow" />
          </div>
          <div className="hidden lg:block">
            <div className="font-display font-bold text-sm tracking-[0.2em] glow-text-sm uppercase">
              JARVIS
            </div>
            <div className="text-jarvis-muted text-[10px] font-mono tracking-widest">
              v2.0 ONLINE
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        <div className="hidden lg:block text-jarvis-muted text-[9px] font-mono tracking-widest uppercase px-2 mb-3">
          Navigation
        </div>
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon
          const active = activePage === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 + 0.2 }}
              className={`
                w-full flex items-center gap-3 px-2 lg:px-3 py-2.5 rounded-lg
                text-left transition-all duration-200 group relative overflow-hidden
                ${active
                  ? 'bg-jarvis-primary/10 text-jarvis-primary'
                  : 'text-jarvis-muted hover:text-jarvis-text hover:bg-white/5'}
              `}
            >
              {/* Active indicator */}
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-jarvis-primary"
                  style={{ boxShadow: '2px 0 8px rgba(0,229,255,0.6)' }}
                />
              )}
              <Icon
                size={17}
                className={`flex-shrink-0 transition-all duration-200 ${active ? 'text-jarvis-primary' : 'group-hover:text-jarvis-text'}`}
                style={active ? { filter: 'drop-shadow(0 0 6px rgba(0,229,255,0.8))' } : {}}
              />
              <span className="hidden lg:block font-sans text-xs font-medium tracking-wide flex-1">
                {item.label}
              </span>
              {active && (
                <ChevronRight size={12} className="hidden lg:block text-jarvis-primary opacity-60" />
              )}
            </motion.button>
          )
        })}

        {/* History list (when on history page) */}
        {activePage === 'history' && conversations.length > 0 && (
          <div className="mt-3 hidden lg:block">
            <div className="text-jarvis-muted text-[9px] font-mono tracking-widest uppercase px-2 mb-2">
              Recent
            </div>
            <div className="space-y-0.5">
              {conversations.slice(0, 8).map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => { loadMessages(conv.id); setActivePage('assistant') }}
                  className="w-full text-left px-2 py-1.5 rounded text-jarvis-muted text-xs hover:text-jarvis-text hover:bg-white/5 truncate transition-colors"
                >
                  {conv.title || 'Conversation'}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* User section */}
      <div className="p-2 border-t border-jarvis-border">
        {user ? (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 px-2 py-1.5">
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(0,229,255,0.15)', border: '1px solid rgba(0,229,255,0.3)' }}>
                <User size={12} className="text-jarvis-primary" />
              </div>
              <div className="hidden lg:block flex-1 min-w-0">
                <div className="text-[10px] font-mono text-jarvis-text truncate">
                  {user.email?.split('@')[0]}
                </div>
                <div className="text-[9px] text-jarvis-muted">Authorized</div>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-2 py-1.5 rounded text-jarvis-muted hover:text-jarvis-danger text-xs transition-colors w-full"
            >
              <LogOut size={13} />
              <span className="hidden lg:block">Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="px-2 py-1.5 text-jarvis-muted text-[10px] font-mono">
            <span className="hidden lg:block">Not authenticated</span>
          </div>
        )}
      </div>
    </motion.aside>
  )
}
