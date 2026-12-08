import { motion } from 'framer-motion'

/** Quiet backdrop: two soft glows and two thin circles. The circles hide on the title slide, which draws its own. */
export function Background({ index, bare }: { index: number; bare?: boolean }) {
  const shift = index % 2 === 0 ? 1 : -1
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <motion.div
        animate={{ x: 80 * shift }}
        transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}
        style={{
          position: 'absolute', width: '70vw', height: '70vw', right: '-26vw', top: '-34vw',
          background: 'radial-gradient(closest-side, rgba(47,216,201,0.10), rgba(47,216,201,0) 70%)',
        }}
      />
      <motion.div
        animate={{ x: -80 * shift }}
        transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}
        style={{
          position: 'absolute', width: '60vw', height: '60vw', left: '-26vw', bottom: '-38vw',
          background: 'radial-gradient(closest-side, rgba(196,92,242,0.09), rgba(196,92,242,0) 70%)',
        }}
      />
      <motion.svg
        viewBox="-500 -500 1000 1000"
        animate={{ opacity: index === 0 || bare ? 0 : 0.35, rotate: index * 6 }}
        transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ position: 'absolute', width: '70vw', height: '70vw', right: '-34vw', top: '-34vw' }}
      >
        <circle r={470} fill="none" stroke="#2fd8c9" strokeOpacity={0.35} strokeWidth={0.8} />
        <circle r={360} fill="none" stroke="#c45cf2" strokeOpacity={0.25} strokeWidth={0.8} />
      </motion.svg>
    </div>
  )
}
