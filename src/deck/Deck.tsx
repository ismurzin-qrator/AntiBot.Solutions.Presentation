import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { SlideDef } from './types'
import { Background } from './Background'
import { Overview } from './Overview'

const W = 1600
const H = 900

interface Pos { i: number; s: number }

function readHash(n: number): number {
  const m = window.location.hash.match(/^#(\d+)/)
  if (!m) return 0
  return Math.min(Math.max(parseInt(m[1], 10) - 1, 0), n - 1)
}

export function Deck({ slides, label, onSwitch }: { slides: SlideDef[]; label: string; onSwitch: (id: string) => void }) {
  const n = slides.length
  const [pos, setPos] = useState<Pos>(() => ({ i: readHash(n), s: 0 }))
  const [dir, setDir] = useState(1)
  const [overview, setOverview] = useState(false)
  const [box, setBox] = useState({ scale: 1, left: 0, top: 0 })

  useLayoutEffect(() => {
    const fit = () => {
      const scale = Math.min(window.innerWidth / W, window.innerHeight / H)
      setBox({ scale, left: (window.innerWidth - W * scale) / 2, top: (window.innerHeight - H * scale) / 2 })
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const target = `#${pos.i + 1}`
    if (window.location.hash !== target) history.replaceState(null, '', target)
  }, [pos.i])

  useEffect(() => {
    const onHash = () => setPos({ i: readHash(n), s: 0 })
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [n])

  const go = useCallback((i: number, s = 0) => {
    setPos((p) => {
      setDir(i >= p.i ? 1 : -1)
      return { i: Math.min(Math.max(i, 0), n - 1), s }
    })
  }, [n])

  const next = useCallback(() => {
    setPos((p) => {
      if (p.s < slides[p.i].steps) return { i: p.i, s: p.s + 1 }
      if (p.i < n - 1) { setDir(1); return { i: p.i + 1, s: 0 } }
      return p
    })
  }, [slides, n])

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.s > 0) return { i: p.i, s: p.s - 1 }
      if (p.i > 0) { setDir(-1); return { i: p.i - 1, s: slides[p.i - 1].steps } }
      return p
    })
  }, [slides])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (k === 'o' || k === 'O' || k === 'Escape') {
        if (k === 'Escape' && !overview) return
        setOverview((v) => !v)
        return
      }
      if (overview) return
      if (k === 'ArrowRight' || k === 'ArrowDown' || k === ' ' || k === 'PageDown' || k === 'Enter') {
        e.preventDefault()
        if (e.shiftKey) go(pos.i + 1)
        else next()
      } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') {
        e.preventDefault()
        if (e.shiftKey) go(pos.i - 1)
        else prev()
      } else if (k === 'Home') go(0)
      else if (k === 'End') go(n - 1, slides[n - 1].steps)
      else if (k === 'd' || k === 'D') onSwitch(slides[pos.i].id)
      else if (k === 'f' || k === 'F') {
        if (document.fullscreenElement) document.exitFullscreen()
        else document.documentElement.requestFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, go, overview, pos.i, n, slides, onSwitch])

  const slide = slides[pos.i]
  const progress = ((pos.i + (slide.steps ? pos.s / slide.steps : 1)) / n) * 100

  return (
    <div className="viewport">
      <Background index={pos.i} bare={slides[pos.i].bare} />
      <div className="stage" style={{ transform: `scale(${box.scale})`, left: box.left, top: box.top }}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={slide.id}
            className="slide"
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: 60 * d, filter: 'blur(8px)' }),
              center: { opacity: 1, x: 0, filter: 'blur(0px)' },
              exit: (d: number) => ({ opacity: 0, x: -60 * d, filter: 'blur(8px)' }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {slide.render(pos.s)}
          </motion.div>
        </AnimatePresence>
        <div className="chrome-brand"><i />Qrator Labs · Mobile AntiBot</div>
        <div className="chrome-num"><b>{String(pos.i + 1).padStart(2, '0')}</b></div>
        <div className="progress"><div style={{ width: `${progress}%` }} /></div>
      </div>
      {overview && (
        <Overview
          slides={slides}
          label={label}
          current={pos.i}
          onPick={(i) => { go(i); setOverview(false) }}
        />
      )}
    </div>
  )
}
