import type { ReactNode } from 'react'

/* ---------- unverified marker ---------- */
export function Warn({ children }: { children?: ReactNode }) {
  return (
    <span
      title="Не подтверждено источником: рассуждение"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        color: 'var(--amber)', fontFamily: 'var(--mono)', fontSize: '0.82em',
        border: '1px solid rgba(244,183,74,0.35)', borderRadius: 6,
        padding: '0 6px', marginLeft: 6, verticalAlign: '0.08em', whiteSpace: 'nowrap',
      }}
    >
      ⚠{children ? <span>{children}</span> : null}
    </span>
  )
}

/* ---------- lane icons ---------- */
export type LaneKind = 'attacker' | 'app' | 'tee' | 'verifier' | 'edge' | 'origin' | 'user'

export const LANE_COLOR: Record<LaneKind, string> = {
  attacker: 'var(--red)',
  app: 'var(--teal)',
  tee: 'var(--violet)',
  verifier: 'var(--magenta)',
  edge: 'var(--cyan)',
  origin: '#aab4c6',
  user: 'var(--green)',
}

export function LaneIcon({ kind, size = 18 }: { kind: LaneKind; size?: number }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
      {kind === 'app' && (<><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>)}
      {kind === 'tee' && (<><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>)}
      {kind === 'verifier' && (<><path d="M12 2.5 19.5 5.5v6c0 4.6-3.2 8.3-7.5 10-4.3-1.7-7.5-5.4-7.5-10v-6Z" /><path d="m8.8 12 2.3 2.3 4.2-4.6" /></>)}
      {kind === 'edge' && (<><path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3Z" /><path d="M12 2.5v19M3.5 7.3 20.5 16.7M20.5 7.3 3.5 16.7" opacity=".45" /></>)}
      {kind === 'origin' && (<><rect x="4" y="4" width="16" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="16" height="6.5" rx="1.5" /><path d="M7.5 7.2h.01M7.5 16.7h.01" /></>)}
      {kind === 'user' && (<><circle cx="12" cy="8" r="3.8" /><path d="M4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7" /></>)}
      {kind === 'attacker' && (<><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.5" /><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" /></>)}
    </svg>
  )
}
