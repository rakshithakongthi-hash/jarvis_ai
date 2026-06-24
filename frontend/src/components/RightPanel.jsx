import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Globe, GitBranch, Play, Activity, ExternalLink, Cpu, Zap } from 'lucide-react'

const QUICK_LINKS = [
  { icon: Globe,     label: 'Google',  url: 'https://google.com',      color: '#4285F4' },
  { icon: GitBranch, label: 'GitHub',  url: 'https://github.com',      color: '#ffffff' },
  { icon: Play,      label: 'YouTube', url: 'https://youtube.com',     color: '#FF0000' },
  { icon: Globe,     label: 'ChatGPT', url: 'https://chat.openai.com', color: '#10a37f' },
]

function LiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hours   = time.getHours().toString().padStart(2, '0')
  const minutes = time.getMinutes().toString().padStart(2, '0')
  const seconds = time.getSeconds().toString().padStart(2, '0')
  const date    = time.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <div className="glass-panel rounded-xl p-4 relative overflow-hidden hud-corner">
      {/* Corner markers */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-jarvis-primary/50" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-jarvis-primary/50" />

      <div className="text-[9px] font-mono text-jarvis-muted tracking-widest uppercase mb-2">
        System Time
      </div>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="font-display font-bold text-3xl glow-text tabular-nums">
          {hours}:{minutes}
        </span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="font-mono text-sm text-jarvis-primary/80 tabular-nums"
        >
          .{seconds}
        </motion.span>
      </div>
      <div className="font-mono text-[10px] text-jarvis-muted">{date}</div>
    </div>
  )
}

function NetworkStats() {
  const [stats, setStats] = useState([
    { label: 'CPU',     value: 34, unit: '%',   color: '#00e5ff' },
    { label: 'Memory',  value: 61, unit: '%',   color: '#00ff88' },
    { label: 'Network', value: 87, unit: 'MB/s', color: '#ffaa00' },
    { label: 'Storage', value: 45, unit: '%',   color: '#ff6688' },
  ])

  // Simulate live stats
  useEffect(() => {
    const id = setInterval(() => {
      setStats(prev => prev.map(s => ({
        ...s,
        value: Math.max(10, Math.min(95, s.value + (Math.random() - 0.5) * 8))
      })))
    }, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="glass-panel rounded-xl p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-jarvis-primary/50" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-jarvis-primary/50" />

      <div className="flex items-center gap-2 mb-3">
        <Activity size={12} className="text-jarvis-primary" />
        <span className="text-[9px] font-mono text-jarvis-muted tracking-widest uppercase">
          System Monitor
        </span>
      </div>
      <div className="space-y-2.5">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="flex justify-between items-center mb-1">
              <span className="font-mono text-[10px] text-jarvis-muted">{stat.label}</span>
              <span className="font-mono text-[10px]" style={{ color: stat.color }}>
                {Math.round(stat.value)}{stat.unit}
              </span>
            </div>
            <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div
                animate={{ width: `${stat.value}%` }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${stat.color}88, ${stat.color})`,
                  boxShadow: `0 0 4px ${stat.color}66`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickLinks() {
  return (
    <div className="glass-panel rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <ExternalLink size={12} className="text-jarvis-primary" />
        <span className="text-[9px] font-mono text-jarvis-muted tracking-widest uppercase">
          Quick Access
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {QUICK_LINKS.map((link) => {
          const Icon = link.icon
          return (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${link.color}44`
                e.currentTarget.style.background = `${link.color}0d`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <Icon size={12} style={{ color: link.color }} />
              <span className="font-sans text-[11px] text-jarvis-text/80">{link.label}</span>
            </motion.a>
          )
        })}
      </div>
    </div>
  )
}

function JarvisInfo() {
  const metrics = [
    { label: 'Model',    value: 'Llama 3.3 70B' },
    { label: 'Provider', value: 'Groq Cloud' },
    { label: 'Latency',  value: '~200ms' },
    { label: 'Context',  value: '128K tokens' },
  ]

  return (
    <div className="glass-panel rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Cpu size={12} className="text-jarvis-primary" />
        <span className="text-[9px] font-mono text-jarvis-muted tracking-widest uppercase">
          AI Core Info
        </span>
      </div>
      <div className="space-y-2">
        {metrics.map((m) => (
          <div key={m.label} className="flex justify-between">
            <span className="font-mono text-[10px] text-jarvis-muted">{m.label}</span>
            <span className="font-mono text-[10px] text-jarvis-primary">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RightPanel() {
  return (
    <motion.aside
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-56 xl:w-64 h-full flex flex-col gap-3 p-3 shrink-0 overflow-y-auto"
    >
      <LiveClock />
      <NetworkStats />
      <QuickLinks />
      <JarvisInfo />

      {/* Status footer */}
      <div className="text-center py-1">
        <div className="font-mono text-[9px] text-jarvis-muted/50 tracking-widest">
          JARVIS AI — ALL SYSTEMS NOMINAL
        </div>
      </div>
    </motion.aside>
  )
}
