import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { LaneIcon, type LaneKind } from '../../deck/ui'
import { TechGrid } from './Market'

const EASE = [0.2, 0.7, 0.2, 1] as const
const CX = 1190
const CY = 450
const RINGS = [
  { r: 120, color: '#2fd8c9', period: 26 },
  { r: 205, color: '#45b8ff', period: 40 },
  { r: 290, color: '#c45cf2', period: 58 },
]

/** Three thin rings with a dot orbiting each, around a centre node; the same motif as the title slide. */
function Orbit({ center, children }: { center: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ position: 'absolute', left: CX, top: CY }}>
      <style>{'@keyframes spin { to { transform: rotate(360deg) } }'}</style>
      {RINGS.map((ring, i) => (
        <motion.div
          key={ring.r}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: EASE }}
          style={{ position: 'absolute', left: -ring.r, top: -ring.r, width: ring.r * 2, height: ring.r * 2 }}
        >
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px solid ${ring.color}55` }} />
          <div style={{ position: 'absolute', inset: 0, animation: `spin ${ring.period}s linear infinite` }}>
            <span style={{ position: 'absolute', left: ring.r - 3.5, top: -3.5, width: 7, height: 7, borderRadius: '50%', background: ring.color }} />
          </div>
        </motion.div>
      ))}
      <div style={{
        position: 'absolute', left: -60, top: -60, width: 120, height: 120, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.25)',
        background: 'rgba(4,6,12,0.8)',
      }}>
        {center}
      </div>
      {children}
    </div>
  )
}

/* ---------- section divider ---------- */

export interface Divider { n: string; title: ReactNode; items: string; icon: LaneKind; color: string }

export function DividerSlide({ n, title, items, icon, color }: Divider) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Orbit center={<span style={{ color, display: 'flex' }}><LaneIcon kind={icon} size={56} /></span>} />
      <div style={{ position: 'absolute', left: 72, top: 0, bottom: 0, width: 760, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div className="mono" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          style={{ fontSize: 120, fontWeight: 500, lineHeight: 1, color, opacity: 0.9 }}>
          {n}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
          style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', margin: '26px 0 0' }}>
          {title}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          style={{ fontSize: 22, lineHeight: 1.5, color: 'var(--muted)', margin: '26px 0 0' }}>
          {items}
        </motion.p>
      </div>
    </div>
  )
}

/* ---------- closing slide ---------- */

export function EndSlide() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '0 72px' }}>
      <div style={{ position: 'absolute', left: 72, right: 72, top: 150 }}>
        <motion.div className="kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          Mobile AntiBot SDK
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
          style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em', margin: '22px 0 0' }}>
          На этом <span style={{ color: 'var(--teal)' }}>всё</span>
        </motion.h1>
      </div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}
        style={{ position: 'absolute', left: 72, right: 72, top: 470 }}>
        <TechGrid cols={4} width={1456} />
      </motion.div>
    </div>
  )
}
