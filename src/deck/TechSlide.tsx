import type { ReactNode } from 'react'
import { Flow, type FlowMsg, type Lane } from './Flow'
import { Header } from './Header'

export interface Point { label: string; text: ReactNode; tone?: 'ok' | 'bad' }

export interface TechSlideProps {
  kicker: string
  title: ReactNode
  tagline: string
  lanes: Lane[]
  msgs: FlowMsg[]
  /** Two or three short points on the right. */
  points: Point[]
  /** Attack cost 1..5 and its one-word reading. */
  cost?: { level: number; word: string }
  evidence: string
}

export const techSteps = (p: Pick<TechSlideProps, 'msgs'>) => p.msgs.length

const costColor = (v: number) => (v <= 2 ? 'var(--red)' : v === 3 ? 'var(--amber)' : 'var(--teal)')

export function TechSlide(p: TechSlideProps & { step: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '64px 72px 0' }}>
      <Header kicker={p.kicker} title={p.title} tagline={p.tagline} />

      <div style={{ position: 'absolute', left: 72, top: 270 }}>
        <Flow lanes={p.lanes} msgs={p.msgs} step={p.step} width={900} height={540} />
      </div>

      <div style={{ position: 'absolute', left: 1080, right: 72, top: 282, display: 'flex', flexDirection: 'column', gap: 34 }}>
        {p.points.map((pt) => (
          <div key={pt.label} style={{ borderLeft: `2px solid ${pt.tone === 'bad' ? 'var(--red)' : pt.tone === 'ok' ? 'var(--teal)' : 'var(--line-2)'}`, paddingLeft: 20 }}>
            <div className="label">{pt.label}</div>
            <div style={{ fontSize: 19, lineHeight: 1.45, marginTop: 8 }}>{pt.text}</div>
          </div>
        ))}

        {p.cost && <div style={{ paddingLeft: 22 }}>
          <div className="label">Цена обхода</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              {[1, 2, 3, 4, 5].map((d) => (
                <span key={d} style={{
                  width: 30, height: 6, borderRadius: 3,
                  background: d <= p.cost!.level ? costColor(p.cost!.level) : 'rgba(255,255,255,0.10)',
                }} />
              ))}
            </div>
            <span style={{ fontSize: 17, fontWeight: 600, color: costColor(p.cost.level) }}>{p.cost.word}</span>
          </div>
        </div>}
      </div>

      <div className="mono" style={{ position: 'absolute', right: 72, bottom: 64, fontSize: 12, color: 'var(--dim)' }}>
        основание: {p.evidence}
      </div>
    </div>
  )
}
