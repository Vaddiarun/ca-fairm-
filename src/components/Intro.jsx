import { useEffect, useMemo, useState } from 'react'
import { LOGO_W, LOGO_H, LOGO_COLORS, logoPieces } from '../data/logoPieces'

// Opening animation: the logo starts broken into pieces scattered around the screen,
// then the pieces drift in and lock together. Shown once per visit (per browser tab session).
const SEEN_KEY = 'jsk-intro-seen'

// small deterministic random so the scatter looks the same each time
const rand = (i, salt) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export default function Intro() {
  const [stage, setStage] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
      if (sessionStorage.getItem(SEEN_KEY)) return 'done'
    } catch { /* storage blocked: still show */ }
    return 'scattered'
  })

  const scatter = useMemo(() => logoPieces.map((p, i) => {
    const angle = rand(i, 1) * Math.PI * 2
    const dist = 260 + rand(i, 2) * 420
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r: (rand(i, 3) - 0.5) * 220,
      s: 0.4 + rand(i, 4) * 0.9,
    }
  }), [])

  // delay per piece: letters first, then signal arcs, then the tagline left to right
  const delays = useMemo(() => {
    let t = 0, s = 0
    return logoPieces.map((p) => {
      if (p.g === 'letter') return 120 + (t++) * 180
      if (p.g === 'signal') return 900 + (s++) * 120
      return 1350 + Math.round(p.cx * 1.6)
    })
  }, [])

  useEffect(() => {
    if (stage === 'done') return
    document.documentElement.style.overflow = 'hidden'
    const timers = [
      setTimeout(() => setStage('assembling'), 60),
      setTimeout(() => setStage('assembled'), 2500),
      setTimeout(() => setStage('leaving'), 3300),
      setTimeout(() => finish(), 4000),
    ]
    return () => { timers.forEach(clearTimeout); document.documentElement.style.overflow = '' }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const finish = () => {
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* ignore */ }
    document.documentElement.style.overflow = ''
    setStage('done')
  }

  if (stage === 'done') return null
  const together = stage !== 'scattered'

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-white transition-opacity duration-700 ${stage === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      role="presentation"
    >
      <div className={`w-[min(78vw,520px)] transition-transform duration-700 ease-in ${stage === 'leaving' ? 'scale-[0.92]' : ''}`}>
        <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className="w-full overflow-visible" role="img" aria-label="JSK Integrated Consulting">
          {logoPieces.map((p, i) => {
            const s = scatter[i]
            return (
              <path
                key={i}
                d={p.d}
                fill={LOGO_COLORS[p.c]}
                fillRule="evenodd"
                className={`intro-piece ${p.g === 'signal' && stage === 'assembled' ? 'intro-signal' : ''}`}
                style={{
                  transform: together ? 'none' : `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${s.s})`,
                  opacity: together ? 1 : 0,
                  transitionDelay: `${delays[i]}ms`,
                  animationDelay: p.g === 'signal' ? `${(3 - (logoPieces.filter((q) => q.g === 'signal').indexOf(p))) * 110}ms` : undefined,
                }}
              />
            )
          })}
        </svg>
      </div>
      <button onClick={finish} className="absolute bottom-6 right-6 rounded-md px-3 py-2 text-[13px] text-slate-400 hover:text-ink">
        Skip
      </button>
    </div>
  )
}
