import type { ReactNode } from 'react'

/** Slide header: kicker, title and one short tagline. */
export function Header({ kicker, title, tagline }: { kicker: string; title: ReactNode; tagline: string }) {
  return (
    <>
      <div className="kicker">{kicker}</div>
      <h1 className="h1">{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16, fontSize: 21, color: 'var(--muted)' }}>
        <span style={{ width: 18, height: 2, background: 'var(--teal)', flex: 'none' }} />
        {tagline}
      </div>
    </>
  )
}
