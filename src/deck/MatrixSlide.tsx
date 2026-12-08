import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from './Header'
import { Conclusion } from './DetailSlide'

export type Cell = 'full' | 'part' | 'none' | 'na' | 'unk'

export interface MatrixSlideProps {
  kicker: string
  title: ReactNode
  tagline: string
  rows: { id: string; name: string; hint?: string; accent?: boolean }[]
  cols: { id: string; label: string }[]
  cells: Record<string, Record<string, Cell>>
  legend: { full: string; part: string; none: string }
  /** Column that lights up on step 1. */
  highlight?: string
  note?: string
  /** Minimum row height; lower it for long tables. */
  rowH?: number
  conclusion: ReactNode
}

export const matrixSteps = (p: Pick<MatrixSlideProps, 'highlight'>) => (p.highlight ? 2 : 1)

function Mark({ c }: { c: Cell }) {
  if (c === 'full') return <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--teal)' }} />
  if (c === 'part') return <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--amber)', background: 'linear-gradient(90deg, var(--amber) 50%, transparent 50%)' }} />
  if (c === 'none') return <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--red)', opacity: 0.8 }} />
  if (c === 'na') return <span style={{ width: 12, height: 2, background: 'var(--dim)' }} />
  return <span className="mono" style={{ fontSize: 15, color: 'var(--dim)' }}>?</span>
}

export function MatrixSlide(p: MatrixSlideProps & { step: number }) {
  const lit = p.highlight && p.step >= 1
  const grid = `300px repeat(${p.cols.length}, 1fr)`
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker={p.kicker} title={p.title} tagline={p.tagline} />

      <div style={{ position: 'absolute', left: 72, right: 72, top: 262 }}>
        <div style={{ display: 'grid', gridTemplateColumns: grid, alignItems: 'end', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
          <div />
          {p.cols.map((c) => (
            <motion.div
              key={c.id}
              initial={false}
              animate={{ color: lit && c.id === p.highlight ? '#2fd8c9' : '#8d97ab' }}
              style={{ fontSize: 15, fontWeight: 600, textAlign: 'center', lineHeight: 1.25, padding: '0 4px' }}
            >
              {c.label}
            </motion.div>
          ))}
        </div>
        {p.rows.map((r) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: grid, alignItems: 'stretch', minHeight: p.rowH ?? 52, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ alignSelf: 'center', padding: r.hint ? '6px 0' : 0 }}>
              <div style={{ fontSize: 18, fontWeight: 600, color: r.accent ? 'var(--teal)' : 'var(--text)' }}>{r.name}</div>
              {r.hint && <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 2, lineHeight: 1.3, paddingRight: 12 }}>{r.hint}</div>}
            </div>
            {p.cols.map((c) => (
              <motion.div
                key={c.id}
                initial={false}
                animate={{
                  backgroundColor: lit && c.id === p.highlight ? 'rgba(47,216,201,0.08)' : 'rgba(47,216,201,0)',
                  opacity: lit && c.id !== p.highlight ? 0.45 : 1,
                }}
                transition={{ duration: 0.4 }}
                style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Mark c={p.cells[r.id][c.id]} />
              </motion.div>
            ))}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 28, marginTop: 18, fontSize: 14, color: 'var(--muted)', alignItems: 'center' }}>
          {(['full', 'part', 'none'] as const).map((k) => (
            <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mark c={k} />{p.legend[k]}</span>
          ))}
          {p.note && <span style={{ marginLeft: 'auto', color: 'var(--dim)' }}>{p.note}</span>}
        </div>
      </div>

      <Conclusion on={p.step >= matrixSteps(p)}>{p.conclusion}</Conclusion>
    </div>
  )
}
