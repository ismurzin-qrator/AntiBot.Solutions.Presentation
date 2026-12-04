import { motion } from 'framer-motion'

const RINGS = [
  { r: 120, color: '#2fd8c9', tag: 'доказать', period: 26 },
  { r: 205, color: '#45b8ff', tag: 'удорожить', period: 40 },
  { r: 290, color: '#c45cf2', tag: 'оценить', period: 58 },
]

const CX = 1190
const CY = 450
const TAG_ANGLE = (-38 / 180) * Math.PI

export function TitleSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <style>{'@keyframes spin { to { transform: rotate(360deg) } }'}</style>

      <div style={{ position: 'absolute', left: CX, top: CY }}>
        {RINGS.map((ring, i) => (
          <motion.div
            key={ring.r}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ position: 'absolute', left: -ring.r, top: -ring.r, width: ring.r * 2, height: ring.r * 2 }}
          >
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px solid ${ring.color}55` }} />
            <div style={{ position: 'absolute', inset: 0, animation: `spin ${ring.period}s linear infinite` }}>
              <span style={{
                position: 'absolute', left: ring.r - 3.5, top: -3.5, width: 7, height: 7,
                borderRadius: '50%', background: ring.color,
              }} />
            </div>
            <div style={{
              position: 'absolute',
              left: ring.r + ring.r * Math.cos(TAG_ANGLE) + 14,
              top: ring.r + ring.r * Math.sin(TAG_ANGLE) - 11,
              fontSize: 16, fontWeight: 600, color: ring.color, whiteSpace: 'nowrap',
            }}>
              {ring.tag}
            </div>
          </motion.div>
        ))}
        <div style={{
          position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid rgba(255,255,255,0.25)', fontSize: 20, fontWeight: 800,
        }}>
          API
        </div>
      </div>

      <div style={{ position: 'absolute', left: 72, top: 0, bottom: 0, width: 700, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div className="kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          Mobile AntiBot SDK
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
          style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.03em', margin: '22px 0 0' }}
        >
          Защита мобильного API от <span style={{ color: 'var(--teal)' }}>автоматизации</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          style={{ fontSize: 23, lineHeight: 1.45, color: 'var(--muted)', margin: '28px 0 0' }}
        >
          Подходы, цена их обхода и как они складываются
        </motion.p>
      </div>
    </div>
  )
}
