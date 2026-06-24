import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'
import JarvisCore from './JarvisCore'
import Chat from './Chat'
import RightPanel from './RightPanel'
import useStore from '../store/useStore'

function HomeDashboard() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h1 className="font-display font-bold text-4xl glow-text mb-2 tracking-wider">JARVIS AI</h1>
        <p className="font-mono text-sm text-jarvis-muted tracking-widest">JUST A RATHER VERY INTELLIGENT SYSTEM</p>
      </motion.div>
      <JarvisCore />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-4 w-full max-w-lg"
      >
        {[
          { label: 'Uptime', value: '99.9%', sub: 'System availability' },
          { label: 'Requests', value: '∞', sub: 'Capacity' },
          { label: 'Response', value: '<200ms', sub: 'Average latency' },
        ].map((stat) => (
          <div key={stat.label} className="glass-panel rounded-xl p-4 text-center">
            <div className="glow-text font-display text-lg font-bold">{stat.value}</div>
            <div className="font-mono text-[10px] text-jarvis-muted uppercase tracking-wider mt-1">{stat.label}</div>
            <div className="font-mono text-[9px] text-jarvis-muted/50 mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function HistoryPage() {
  const { conversations, loadMessages, setActivePage } = useStore()

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-semibold text-xl glow-text-sm mb-6 tracking-wider"
        >
          Conversation History
        </motion.h2>
        {conversations.length === 0 ? (
          <div className="text-center py-16">
            <div className="font-mono text-sm text-jarvis-muted">No conversations yet, Sir.</div>
          </div>
        ) : (
          <div className="space-y-2">
            {conversations.map((conv, i) => (
              <motion.button
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => { loadMessages(conv.id); setActivePage('assistant') }}
                className="w-full text-left glass-panel rounded-xl px-4 py-3 hover:border-jarvis-primary/40 transition-all duration-200 group"
              >
                <div className="font-sans text-sm text-jarvis-text group-hover:text-jarvis-primary transition-colors truncate">
                  {conv.title || 'Untitled Conversation'}
                </div>
                <div className="font-mono text-[10px] text-jarvis-muted mt-1">
                  {new Date(conv.created_at).toLocaleString()}
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-semibold text-xl glow-text-sm mb-6 tracking-wider"
        >
          System Settings
        </motion.h2>
        <div className="space-y-4">
          {[
            { section: 'AI Configuration', items: [
              { label: 'Model', value: 'llama-3.3-70b-versatile', type: 'text' },
              { label: 'Temperature', value: '0.75', type: 'text' },
              { label: 'Max Tokens', value: '2048', type: 'text' },
            ]},
            { section: 'Interface', items: [
              { label: 'Theme', value: 'JARVIS Dark', type: 'text' },
              { label: 'Animations', value: 'Enabled', type: 'text' },
            ]},
          ].map((group) => (
            <div key={group.section} className="glass-panel rounded-xl p-5">
              <div className="font-mono text-[10px] text-jarvis-muted tracking-widest uppercase mb-4">
                {group.section}
              </div>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="font-sans text-sm text-jarvis-text/80">{item.label}</span>
                    <span className="font-mono text-xs text-jarvis-primary">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="glass-panel rounded-xl p-5">
            <div className="font-mono text-[10px] text-jarvis-muted tracking-widest uppercase mb-3">
              Environment
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-jarvis-success" />
                <span className="text-jarvis-muted">Backend API connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-jarvis-primary" />
                <span className="text-jarvis-muted">Supabase initialized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { activePage } = useStore()

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-jarvis-dark relative">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-overlay opacity-100 pointer-events-none" />
      {/* Radial glow at center */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,229,255,0.04) 0%, transparent 65%)',
        }}
      />

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: ['-100%', '100vh'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(transparent, rgba(0,229,255,0.08), transparent)' }}
        />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top HUD bar */}
        <div className="flex items-center justify-between px-6 py-2 border-b border-jarvis-border glass-panel shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-jarvis-success animate-pulse-glow" />
              <span className="font-mono text-[10px] text-jarvis-muted tracking-widest">
                SYSTEM ONLINE
              </span>
            </div>
            <div className="hidden md:flex items-center gap-1 font-mono text-[10px] text-jarvis-muted/50">
              <span>JARVIS</span>
              <span className="text-jarvis-muted/30">/</span>
              <span className="capitalize text-jarvis-muted">{activePage}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Decorative data points */}
            {['PWR', 'NET', 'SYS'].map((label) => (
              <div key={label} className="hidden sm:flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-jarvis-primary/60 animate-pulse" />
                <span className="font-mono text-[9px] text-jarvis-muted/60">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 flex min-h-0">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex">
                <HomeDashboard />
              </motion.div>
            )}
            {activePage === 'assistant' && (
              <motion.div key="assistant" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex">
                {/* Center area: Orb + Chat split */}
                <div className="flex-1 flex flex-col min-w-0">
                  {/* Orb section */}
                  <div className="flex items-center justify-center py-6 shrink-0 border-b border-jarvis-border">
                    <JarvisCore />
                  </div>
                  {/* Chat below orb */}
                  <div className="flex-1 glass-panel min-h-0">
                    <Chat />
                  </div>
                </div>
              </motion.div>
            )}
            {activePage === 'history' && (
              <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex">
                <HistoryPage />
              </motion.div>
            )}
            {activePage === 'settings' && (
              <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex">
                <SettingsPage />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right panel */}
      <RightPanel />
    </div>
  )
}
