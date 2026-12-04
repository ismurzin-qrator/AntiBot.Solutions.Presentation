import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Header } from './Header'

export interface Column { label: string; color?: string; items: ReactNode[] }

export interface DetailSlideProps {
  kicker: string
  title: ReactNode
  tagline: string
  /** Two or three columns. Titles show at once in grey; each step lights one column. */
  columns: Column[]
  /** Optional closing line, shown one step after the last column. */
  conclusion?: ReactNode
  /** Optional source captions at the bottom, always visible. */
  notes?: ReactNode[]
}

export const detailSteps = (p: Pick<DetailSlideProps, 'columns' | 'conclusion'>) => p.columns.length + (p.conclusion ? 1 : 0)

/** A titled group that sits grey until `on`, then lights up and shows its content. */
export function Reveal({ on, label, color = 'var(--teal)', children }: { on: boolean; label: string; color?: string; children: ReactNode }) {
  return (
    <div>
      <motion.div
        initial={false}
        animate={{ borderTopColor: on ? color : 'rgba(255,255,255,0.12)' }}
        transition={{ duration: 0.4 }}
        style={{ borderTop: '2px solid', paddingTop: 20 }}
      >
        <motion.div
          className="label"
          initial={false}
          animate={{ color: on ? color : '#5b6478' }}
          transition={{ duration: 0.4 }}
          style={{ fontSize: 14 }}
        >
          {label}
        </motion.div>
      </motion.div>
      <motion.div
        initial={false}
        animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function ItemList({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {items.map((it, k) => (
        <li key={k} style={{ fontSize: 19, lineHeight: 1.4 }}>{it}</li>
      ))}
    </ul>
  )
}

export function DetailSlide(p: DetailSlideProps & { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker={p.kicker} title={p.title} tagline={p.tagline} />
      <div style={{ position: 'absolute', left: 72, right: 72, top: 280, display: 'grid', gridTemplateColumns: `repeat(${p.columns.length}, 1fr)`, gap: 56 }}>
        {p.columns.map((c, i) => (
          <Reveal key={c.label} on={i < p.step} label={c.label} color={c.color}>
            <ItemList items={c.items} />
          </Reveal>
        ))}
      </div>
      {p.conclusion && <Conclusion on={p.step > p.columns.length}>{p.conclusion}</Conclusion>}
      {p.notes && <Notes notes={p.notes} />}
    </div>
  )
}

/** Source captions at the bottom of a slide, numbered to match superscripts in the items. */
export function Notes({ notes }: { notes: ReactNode[] }) {
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, bottom: 62, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, lineHeight: 1.35, color: 'var(--dim)' }}>
      {notes.map((n, i) => (
        <div key={i}><span className="mono" style={{ marginRight: 8 }}>{i + 1}</span>{n}</div>
      ))}
    </div>
  )
}

/** Superscript marker that points to a caption in Notes. */
export const Ref = ({ n }: { n: number }) => (
  <sup style={{ fontSize: '0.7em', color: 'var(--dim)', marginLeft: 2 }}>{n}</sup>
)

/** Bottom line with the slide's takeaway. */
export function Conclusion({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      style={{ position: 'absolute', left: 72, right: 72, bottom: 92, display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, fontWeight: 600 }}
    >
      <span className="label" style={{ color: 'var(--teal)', fontSize: 14 }}>Вывод</span>
      {children}
    </motion.div>
  )
}

/** A column item: a short lead, an optional muted explanation and an optional line of example apps. */
export function Item({ lead, sub, ex }: { lead: ReactNode; sub?: ReactNode; ex?: ReactNode }) {
  return (
    <>
      <div style={{ fontWeight: 600 }}>{lead}</div>
      {sub && <div style={{ fontSize: 16.5, color: 'var(--muted)', marginTop: 3 }}>{sub}</div>}
      {ex && <div style={{ fontSize: 16.5, color: 'var(--teal)', opacity: 0.85, marginTop: 3 }}>{ex}</div>}
    </>
  )
}
