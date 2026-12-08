import { StrictMode } from 'react'
import { MotionGlobalConfig } from 'framer-motion'
import { createRoot } from 'react-dom/client'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles.css'
import { Deck } from './deck/Deck'
import { slides } from './slides'
import { shortSlides } from './slides/short'

const params = new URLSearchParams(location.search)

// ?instant renders every state without animation: for checks and printing.
if (params.has('instant')) MotionGlobalConfig.skipAnimations = true

// ?deck=short selects the short version; D switches versions and keeps the slide when both have it.
const isShort = params.get('deck') === 'short'
const current = isShort ? shortSlides : slides
const other = isShort ? slides : shortSlides

function switchDeck(id: string) {
  const i = Math.max(other.findIndex((s) => s.id === id), 0)
  const p = new URLSearchParams(location.search)
  if (isShort) p.delete('deck')
  else p.set('deck', 'short')
  const q = p.toString()
  location.assign(`${location.pathname}${q ? `?${q}` : ''}#${i + 1}`)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Deck slides={current} label={isShort ? 'Короткая версия' : 'Полная версия'} onSwitch={switchDeck} />
  </StrictMode>,
)
