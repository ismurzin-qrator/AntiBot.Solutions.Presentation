import { useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import type { SlideDef } from './types'

function Thumb({ slide, n, active, onClick }: { slide: SlideDef; n: number; active: boolean; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.2)
  useLayoutEffect(() => {
    if (ref.current) setScale(ref.current.clientWidth / 1600)
  }, [])
  return (
    <div ref={ref} role="button" tabIndex={0} className={`thumb${active ? ' active' : ''}`} onClick={onClick}>
      <div className="thumb-inner" style={{ transform: `scale(${scale})` }}>
        {slide.render(slide.steps)}
      </div>
      <div className="thumb-cap"><span>{String(n).padStart(2, '0')}</span>{slide.title}</div>
    </div>
  )
}

export function Overview({ slides, label, current, onPick }: { slides: SlideDef[]; label: string; current: number; onPick: (i: number) => void }) {
  const sections: { name: string; items: { s: SlideDef; i: number }[] }[] = []
  slides.forEach((s, i) => {
    const last = sections[sections.length - 1]
    if (last && last.name === s.section) last.items.push({ s, i })
    else sections.push({ name: s.section, items: [{ s, i }] })
  })
  return (
    <div className="overview">
      <div className="label" style={{ marginBottom: 8 }}>{label} · {slides.length} слайдов · D переключает версию</div>
      <MotionConfig reducedMotion="always">
        {sections.map((sec) => (
          <div key={sec.name}>
            <h2>{sec.name}</h2>
            <div className="overview-grid">
              {sec.items.map(({ s, i }) => (
                <Thumb key={s.id} slide={s} n={i + 1} active={i === current} onClick={() => onPick(i)} />
              ))}
            </div>
          </div>
        ))}
      </MotionConfig>
    </div>
  )
}
