import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'

const STATUS_CONFIG = {
  IDLE:       { color: '#00e5ff', label: 'SYSTEM IDLE',    pulse: false },
  LISTENING:  { color: '#00ff88', label: 'LISTENING',      pulse: true },
  THINKING:   { color: '#ffaa00', label: 'PROCESSING',     pulse: true },
  RESPONDING: { color: '#00e5ff', label: 'RESPONDING',     pulse: true },
}

// Decorative arc path component
function Arc({ radius, dashArray, dashOffset, color, opacity = 0.4 }) {
  const size = (radius + 4) * 2
  const cx = size / 2
  const cy = size / 2
  const circumference = 2 * Math.PI * radius

  return (
    <svg
      className="absolute"
      width={size}
      height={size}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
    >
      <circle
        cx={cx} cy={cy} r={radius}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeDasharray={dashArray || `${circumference * 0.25} ${circumference * 0.75}`}
        strokeDashoffset={dashOffset || 0}
        opacity={opacity}
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function JarvisCore() {
  const { jarvisStatus } = useStore()
  const cfg = STATUS_CONFIG[jarvisStatus] || STATUS_CONFIG.IDLE

  return (
    <div className="flex flex-col items-center justify-center gap-6 select-none">
      {/* Main orb container */}
      <div className="relative flex items-center justify-center" style={{ width: 280, height: 280 }}>

        {/* Outermost pulse rings — appear when active */}
        <AnimatePresence>
          {cfg.pulse && (
            <>
              <motion.div
                key="pulse1"
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute rounded-full"
                style={{
                  width: 140, height: 140,
                  border: `1px solid ${cfg.color}`,
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
              <motion.div
                key="pulse2"
                initial={{ scale: 0.8, opacity: 0.6 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.6 }}
                className="absolute rounded-full"
                style={{
                  width: 140, height: 140,
                  border: `1px solid ${cfg.color}`,
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </>
          )}
        </AnimatePresence>

        {/* Ring 1 — outermost slow spin */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute rounded-full"
          style={{
            width: 260, height: 260,
            border: '1px solid rgba(0,229,255,0.15)',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* Tick marks on ring */}
          {[0, 90, 180, 270].map((angle) => (
            <div key={angle} className="absolute" style={{
              width: 6, height: 1,
              background: 'rgba(0,229,255,0.6)',
              top: '50%', left: '50%',
              transformOrigin: '-124px 0',
              transform: `rotate(${angle}deg) translateY(-50%)`,
            }} />
          ))}
        </motion.div>

        {/* Ring 2 — counter rotate */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute rounded-full"
          style={{
            width: 220, height: 220,
            border: '1px dashed rgba(0,229,255,0.2)',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {[45, 135, 225, 315].map((angle) => (
            <div key={angle} className="absolute rounded-full" style={{
              width: 4, height: 4,
              background: 'rgba(0,229,255,0.5)',
              top: '50%', left: '50%',
              transformOrigin: '-106px 0',
              transform: `rotate(${angle}deg) translateY(-50%)`,
            }} />
          ))}
        </motion.div>

        {/* Ring 3 — inner medium spin with arc segments */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute"
          style={{
            width: 180, height: 180,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg width="180" height="180" className="absolute inset-0">
            {/* 3 arcs at 120° each */}
            <circle cx="90" cy="90" r="88"
              fill="none" stroke="rgba(0,229,255,0.35)" strokeWidth="1.5"
              strokeDasharray="80 106"
              strokeLinecap="round"
            />
            <circle cx="90" cy="90" r="88"
              fill="none" stroke="rgba(0,229,255,0.15)" strokeWidth="1"
              strokeDasharray="35 151"
              strokeDashoffset="90"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Ring 4 — innermost fast spin */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="absolute"
          style={{
            width: 148, height: 148,
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg width="148" height="148" className="absolute inset-0">
            <circle cx="74" cy="74" r="72"
              fill="none"
              stroke={cfg.color}
              strokeWidth="1"
              strokeDasharray="50 202"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        {/* Core orb */}
        <motion.div
          animate={{
            scale: cfg.pulse ? [1, 1.06, 1] : [1, 1.03, 1],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{ duration: cfg.pulse ? 1.5 : 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 rounded-full flex items-center justify-center"
          style={{
            width: 110, height: 110,
            background: `radial-gradient(circle at 35% 35%, rgba(0,240,255,0.35) 0%, rgba(0,180,255,0.15) 40%, rgba(0,80,255,0.08) 70%, transparent 100%)`,
            border: `1px solid ${cfg.color}`,
            boxShadow: `0 0 30px ${cfg.color}55, 0 0 60px ${cfg.color}22, inset 0 0 30px rgba(0,229,255,0.15)`,
          }}
        >
          {/* Inner core glow */}
          <motion.div
            animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-full"
            style={{
              width: 40, height: 40,
              background: `radial-gradient(circle, ${cfg.color} 0%, transparent 70%)`,
            }}
          />

          {/* J letter */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-bold text-2xl tracking-widest"
              style={{ color: cfg.color, textShadow: `0 0 20px ${cfg.color}, 0 0 40px ${cfg.color}66` }}>
              J
            </span>
          </div>
        </motion.div>

        {/* Corner HUD decorations */}
        {[
          { top: 0, left: 0, rotate: 0 },
          { top: 0, right: 0, rotate: 90 },
          { bottom: 0, right: 0, rotate: 180 },
          { bottom: 0, left: 0, rotate: 270 },
        ].map((pos, i) => (
          <div key={i} className="absolute" style={{ ...pos, width: 20, height: 20 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" style={{ transform: `rotate(${pos.rotate}deg)` }}>
              <path d="M2 18 L2 2 L18 2" stroke="rgba(0,229,255,0.5)" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        ))}
      </div>

      {/* Status text */}
      <div className="flex flex-col items-center gap-2">
        <motion.div
          key={jarvisStatus}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
        >
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }}
          />
          <span className="font-mono text-xs tracking-[0.3em] uppercase"
            style={{ color: cfg.color, textShadow: `0 0 8px ${cfg.color}88` }}>
            {cfg.label}
          </span>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.6 }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }}
          />
        </motion.div>

        {/* Sub status line */}
        <div className="font-mono text-[10px] tracking-widest text-jarvis-muted">
          JARVIS AI v2.0 — SYSTEM ONLINE
        </div>

        {/* Data readout bars */}
        <div className="flex gap-1 mt-1">
          {[0.6, 0.9, 0.4, 0.75, 0.5, 0.85, 0.3].map((h, i) => (
            <motion.div
              key={i}
              animate={{ scaleY: [h, h * 0.5 + Math.random() * 0.5, h] }}
              transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 rounded-sm origin-bottom"
              style={{
                height: 20 * h,
                background: `rgba(0,229,255,${0.3 + h * 0.4})`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
