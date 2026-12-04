import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from './Header'

export type Status = 'closed' | 'partial' | 'open'

export interface Attacker { id: string; name: string; hint?: string }

export interface Verdict { status: Status; why: string; next?: string }

export interface VerdictSlideProps {
  kicker: string
  title: ReactNode
  tagline: string
  attackers: Attacker[]
  verdicts: Record<string, Verdict>
  /** Attackers an earlier layer already cut off: collapsed into one dim row. */
  base?: { label: string; ids: string[] }
  conclusion: ReactNode
}

/** Step 1 shows every status, step 2 the conclusion. */
export const verdictSteps = 2

export const STATUS: Record<Status, { label: string; color: string }> = {
  closed: { label: 'отсечён', color: 'var(--teal)' },
  partial: { label: 'частично', color: 'var(--amber)' },
  open: { label: 'проходит', color: 'var(--red)' },
}

const EASE = [0.2, 0.7, 0.2, 1] as const

function Row({ name, hint, v, shown, i, dimAlways }: { name: ReactNode; hint?: string; v: Verdict; shown: boolean; i: number; dimAlways?: boolean }) {
  const s = STATUS[v.status]
  const dim = dimAlways || (shown && v.status === 'closed')
  const d = shown ? i * 0.06 : 0
  return (
    <motion.div
      initial={false}
      animate={{ opacity: dim ? 0.42 : 1 }}
      transition={{ duration: 0.4, delay: d }}
      style={{
        display: 'grid', gridTemplateColumns: '360px 1fr 150px 300px', alignItems: 'center',
        minHeight: 62, borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div style={{ padding: hint ? '8px 0' : 0 }}>
        <div style={{ fontSize: 20, fontWeight: 600 }}>{name}</div>
        {hint && <div style={{ fontSize: 14.5, color: 'var(--muted)', marginTop: 3, lineHeight: 1.3, paddingRight: 16 }}>{hint}</div>}
      </div>
      <motion.div initial={false} animate={{ opacity: shown || dimAlways ? 1 : 0 }} transition={{ duration: 0.35, delay: d }}
        style={{ fontSize: 17, color: 'var(--muted)', paddingRight: 16 }}>
        {v.why}
      </motion.div>
      <motion.div initial={false} animate={{ opacity: shown || dimAlways ? 1 : 0, x: shown || dimAlways ? 0 : -8 }}
        transition={{ duration: 0.35, delay: d, ease: EASE }}
        style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 16, fontWeight: 600, color: s.color }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
        {s.label}
      </motion.div>
      <motion.div initial={false} animate={{ opacity: shown ? 1 : 0 }} transition={{ duration: 0.35, delay: d + 0.1 }}
        style={{ fontSize: 16, color: 'var(--muted)' }}>
        {v.next ? <>→ {v.next}</> : null}
      </motion.div>
    </motion.div>
  )
}

export function VerdictSlide(p: VerdictSlideProps & { step: number }) {
  const shown = p.step >= 1
  const baseIds = new Set(p.base?.ids ?? [])
  const rest = p.attackers.filter((a) => !baseIds.has(a.id))
  const closed = baseIds.size + rest.filter((a) => p.verdicts[a.id].status === 'closed').length
  const partial = rest.filter((a) => p.verdicts[a.id].status === 'partial').length

  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker={p.kicker} title={p.title} tagline={p.tagline} />

      <motion.div
        initial={false}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.4, delay: shown ? 0.35 : 0 }}
        style={{ position: 'absolute', right: 72, top: 92, textAlign: 'right' }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>
          <span style={{ color: 'var(--teal)' }}>{closed}</span>
          <span style={{ color: 'var(--dim)', fontSize: 40 }}> / {p.attackers.length}</span>
        </div>
        <div className="label" style={{ marginTop: 8 }}>
          отсечено{partial ? <span style={{ color: 'var(--amber)' }}> · частично {partial}</span> : null}
        </div>
      </motion.div>

      <div style={{ position: 'absolute', left: 72, right: 72, top: 268 }}>
        {p.base && (
          <Row
            name={<span style={{ color: 'var(--muted)' }}>Уже отсечены</span>}
            v={{ status: 'closed', why: `${p.base.label}: ${p.attackers.filter((a) => baseIds.has(a.id)).map((a) => a.name.toLowerCase()).join(' · ')}` }}
            shown={shown} i={0} dimAlways
          />
        )}
        {rest.map((a, i) => (
          <Row key={a.id} name={a.name} hint={a.hint} v={p.verdicts[a.id]} shown={shown} i={i + 1} />
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: p.step >= 2 ? 1 : 0, y: p.step >= 2 ? 0 : 10 }}
        transition={{ duration: 0.45, ease: EASE }}
        style={{ position: 'absolute', left: 72, right: 72, bottom: 92, display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, fontWeight: 600 }}
      >
        <span className="label" style={{ color: 'var(--teal)', fontSize: 14 }}>Вывод</span>
        {p.conclusion}
      </motion.div>
    </div>
  )
}
