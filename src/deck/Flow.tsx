import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { LANE_COLOR, LaneIcon, type LaneKind } from './ui'

export interface Lane { id: string; label: string; kind: LaneKind }
export type Tone = 'ok' | 'bad' | 'secret' | 'neutral' | 'accent'

/** One step: an arrow between two lanes. */
export interface FlowMsg {
  from: string
  to: string
  label: ReactNode
  code?: string
  tone?: Tone
}

const TONE: Record<Tone, string> = {
  ok: '#2fd8c9',
  bad: '#ff5f7e',
  secret: '#f4b74a',
  neutral: '#aeb8ca',
  accent: '#c45cf2',
}

const EASE = [0.2, 0.7, 0.2, 1] as const

interface Props {
  lanes: Lane[]
  msgs: FlowMsg[]
  step: number
  width?: number
  height?: number
}

export function Flow({ lanes, msgs, step, width = 900, height = 560 }: Props) {
  const colW = width / lanes.length
  const index: Record<string, number> = Object.fromEntries(lanes.map((l, i) => [l.id, i]))
  const lx = (id: string) => (index[id] + 0.5) * colW
  const headerH = 40
  const top = headerH + 60
  const rowH = Math.min(92, (height - top) / msgs.length)
  const bottom = top + rowH * (msgs.length - 1) + 36
  const shown = Math.min(step, msgs.length)

  return (
    <div style={{ position: 'relative', width, height }}>
      {lanes.map((l) => (
        <div
          key={l.id}
          style={{
            position: 'absolute', top: 0, left: lx(l.id) - colW / 2, width: colW, height: headerH,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
            fontSize: 17, fontWeight: 600, whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: LANE_COLOR[l.kind], display: 'flex' }}><LaneIcon kind={l.kind} size={19} /></span>
          {l.label}
        </div>
      ))}

      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {lanes.map((l) => (
          <line key={l.id} x1={lx(l.id)} x2={lx(l.id)} y1={headerH + 12} y2={bottom} stroke="rgba(255,255,255,0.10)" />
        ))}
        {msgs.slice(0, shown).map((m, i) => {
          const y = top + rowH * i
          const x1 = lx(m.from)
          const x2 = lx(m.to)
          const d = Math.sign(x2 - x1)
          const c = TONE[m.tone ?? 'neutral']
          const isCur = i === shown - 1
          return (
            <motion.g key={i} animate={{ opacity: isCur ? 1 : 0.5 }} transition={{ duration: 0.3 }}>
              <motion.line
                x1={x1} y1={y} x2={x2 - 2 * d} y2={y}
                stroke={c} strokeWidth={1.75}
                strokeDasharray={Math.abs(x2 - x1)}
                initial={{ strokeDashoffset: Math.abs(x2 - x1) }} animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              />
              <motion.polygon
                points={`${x2},${y} ${x2 - 9 * d},${y - 5} ${x2 - 9 * d},${y + 5}`}
                fill={c}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.15 }}
              />
              <circle cx={x1} cy={y} r={3} fill={c} />
            </motion.g>
          )
        })}
      </svg>

      {msgs.slice(0, shown).map((m, i) => {
        const y = top + rowH * i
        const x1 = lx(m.from)
        const x2 = lx(m.to)
        const isCur = i === shown - 1
        const c = TONE[m.tone ?? 'neutral']
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: isCur ? 1 : 0.5, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{
              position: 'absolute', left: Math.min(x1, x2), width: Math.abs(x2 - x1), top: y - 32,
              textAlign: 'center', pointerEvents: 'none',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 600, lineHeight: '22px', whiteSpace: 'nowrap', color: m.tone === 'bad' ? c : 'var(--text)' }}>
              {m.label}
            </div>
            {m.code && (
              <div className="mono" style={{ fontSize: 13, color: 'var(--muted)', marginTop: 18, whiteSpace: 'nowrap' }}>{m.code}</div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
