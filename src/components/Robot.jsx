import { useEffect, useRef, useState } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { company, robot } from '../data/site'
import BookingChat from './BookingChat'

// Lines the robot says when each section scrolls into view
const sectionLines = {
  'what-we-do': 'Software, AI, SAP, Microsoft, staffing, finance and manpower, all in one place.',
  work: 'Here are products our team has designed and built.',
  'skill-pooling': 'Need extra people? We supply IT, SAP and Microsoft talent too.',
  'business-services': 'We also handle accounting, GST and manpower for you.',
  approach: 'Every project has a fixed scope, a fixed price and weekly demos.',
  partners: 'For large SAP programmes we work with Ladera Technology.',
  company: 'Meet the team behind JSK.',
  contact: 'Share your requirements. We reply within one working day.',
}

const menu = [
  { label: 'Show me your work', href: '#work' },
  { label: 'What can you build?', href: '#what-we-do' },
  { label: 'How does a project run?', href: '#approach' },
]

export default function Robot() {
  const wrap = useRef(null)
  const [side, setSide] = useState(() => {
    try { return localStorage.getItem('jsk-robot-side') || robot.side } catch { return robot.side }
  })
  const left = side === 'left'
  const sideRef = useRef(side)
  sideRef.current = side
  const drag = useRef({ on: false, startX: 0, x: 0, moved: false })
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState('menu')
  const [presetNeed, setPresetNeed] = useState('')
  const [up, setUp] = useState(false)
  // Open the panel upwards when the robot is in the lower half of the screen
  useEffect(() => {
    if (!open || !wrap.current) return
    setUp(window.innerWidth < 768 || wrap.current.getBoundingClientRect().top > window.innerHeight * 0.42)
  }, [open, mode])
  const [bubble, setBubble] = useState('')
  const [blink, setBlink] = useState(false)
  const [hop, setHop] = useState(false)
  const openRef = useRef(false)
  openRef.current = open

  // Scroll-follow motion, tilt, jet flame and eye tracking
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = () => window.innerWidth < 768
    let y = null, raf, mx = window.innerWidth / 2, my = window.innerHeight / 2

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      const h = window.innerHeight
      if (mobile()) {
        // phones: travel from near the top to near the bottom as the page scrolls
        const start = h * 0.14, end = h - 150
        return start + p * (end - start)
      }
      return h * 0.16 + p * (h * 0.62)
    }

    const tick = (t) => {
      // hold still while the panel is open so it is easy to read and type
      const still = openRef.current
      // on phones the robot moves to the bottom corner when opened, so its panel fits above it
      const ty = still && mobile() ? window.innerHeight - 150 : still && y !== null ? y : target()
      if (y === null) y = ty
      const v = ty - y
      y += reduce ? v : v * 0.07
      const bob = reduce || still ? 0 : Math.sin(t / 700) * 3
      const tilt = Math.max(-8, Math.min(8, v * 0.12))
      el.style.transform = `translate3d(${drag.current.x}px, ${y + bob}px, 0)`
      el.style.setProperty('--flip', sideRef.current === 'left' ? '-1' : '1')
      el.style.setProperty('--tilt', `${tilt}deg`)
      el.style.setProperty('--speed', Math.min(1, Math.abs(v) / 40).toFixed(2))

      // eyes look toward the pointer
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + 25
      const dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1
      el.style.setProperty('--ex', `${((dx / d) * 2.6 * (sideRef.current === 'left' ? -1 : 1)).toFixed(2)}px`)
      el.style.setProperty('--ey', `${((dy / d) * 1.8).toFixed(2)}px`)
      el.style.setProperty('--hx', `${((dx / d) * 4 * (sideRef.current === 'left' ? -1 : 1)).toFixed(2)}deg`)
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e) => { mx = e.clientX; my = e.clientY }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove) }
  }, [])

  // Blink every few seconds
  useEffect(() => {
    let tm
    const loop = () => {
      tm = setTimeout(() => { setBlink(true); setTimeout(() => setBlink(false), 140); loop() }, 2500 + Math.random() * 3000)
    }
    loop()
    return () => clearTimeout(tm)
  }, [])

  // Greeting, then a line for each section the first time it appears
  useEffect(() => {
    let hide
    const say = (text) => {
      if (openRef.current) return
      setBubble(text)
      clearTimeout(hide)
      hide = setTimeout(() => setBubble(''), 4200)
    }
    const hello = setTimeout(() => say('Hello, I’m the JSK assistant. Click me for quick links.'), 1500)
    const seen = new Set()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !seen.has(e.target.id)) { seen.add(e.target.id); say(sectionLines[e.target.id]) }
      })
    }, { threshold: 0.25 })
    Object.keys(sectionLines).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s) })
    return () => { clearTimeout(hello); clearTimeout(hide); io.disconnect() }
  }, [])

  // Other parts of the page can open the booking chat, e.g. "Request profiles"
  useEffect(() => {
    const onBook = (e) => {
      setPresetNeed(e.detail?.need || '')
      setBubble('')
      setMode('chat')
      setOpen(true)
    }
    window.addEventListener('jsk:book', onBook)
    return () => window.removeEventListener('jsk:book', onBook)
  }, [])

  // Esc closes the menu
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setMode('menu') } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Desktop: drag the robot to the left or right edge; it snaps to the nearer side
  const canDrag = () => robot.draggable && window.innerWidth >= 768
  const onPointerDown = (e) => {
    if (!canDrag() || e.button !== 0) return
    drag.current = { on: true, startX: e.clientX, x: 0, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.on) return
    d.x = e.clientX - d.startX
    if (Math.abs(d.x) > 6) { d.moved = true; setBubble('') }
  }
  const onPointerUp = (e) => {
    const d = drag.current
    if (!d.on) return
    d.on = false
    if (d.moved) {
      const next = e.clientX < window.innerWidth / 2 ? 'left' : 'right'
      setSide(next)
      try { localStorage.setItem('jsk-robot-side', next) } catch { /* ignore */ }
      setOpen(false)
    }
    d.x = 0
  }

  const toggle = () => {
    if (drag.current.moved) { drag.current.moved = false; return }
    setOpen((o) => !o)
    setMode('menu')
    setBubble('')
    setHop(true)
    setTimeout(() => setHop(false), 500)
  }

  return (
    <div ref={wrap} className={`robot-wrap fixed top-0 z-40 ${left ? 'left-3 md:left-6' : 'right-3 md:right-6'}`} style={{ transform: 'translate3d(0,-200px,0)' }}>
      {/* speech bubble */}
      {bubble && !open && (
        <div role="status" className={`robot-pop absolute top-2 w-52 ${left ? 'left-full ml-2 md:ml-3' : 'right-full mr-2 md:mr-3'} rounded-lg border border-line bg-white px-4 py-3 shadow-[0_12px_32px_-12px_rgba(13,14,24,.25)] md:w-60`}>
          <p className="text-[12px] font-medium text-blue">JSK assistant</p>
          <p className="mt-0.5 text-[14px] leading-snug text-ink">{bubble}</p>
        </div>
      )}

      {/* quick menu */}
      {open && (
        <div role="dialog" aria-label="JSK assistant menu" className={`robot-pop absolute bottom-full mb-3 ${left ? 'left-0 md:left-full md:right-auto md:ml-3' : 'right-0 md:right-full md:mr-3'} ${mode === 'chat' ? 'w-[min(22rem,calc(100vw-2rem))]' : 'w-[min(19rem,calc(100vw-2rem))]'} rounded-lg border border-line bg-white p-4 shadow-[0_20px_50px_-16px_rgba(13,14,24,.3)] md:mb-0 ${up ? 'md:bottom-0 md:top-auto' : 'md:bottom-auto md:top-0'}`}>
          {mode === 'chat' ? <BookingChat key={presetNeed || 'general'} presetNeed={presetNeed} onBack={() => { setPresetNeed(''); setMode('menu') }} /> : (<>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-serif text-[20px] font-medium leading-tight">How can we help?</p>
              <p className="mt-1 text-[14px] text-slate-600">Quick links from the JSK assistant</p>
            </div>
            <button onClick={() => setOpen(false)} className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-mist" aria-label="Close menu"><X size={18} /></button>
          </div>
          <ul className="mt-3 space-y-1.5">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center justify-between rounded-md border border-line px-3 text-[15px] transition-colors hover:border-blue hover:text-blue">
                  {m.label}<ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <button onClick={() => { setPresetNeed(''); setMode('chat') }} className="flex min-h-11 w-full items-center justify-between rounded-md bg-blue px-3 text-[15px] font-medium text-white hover:bg-blue-dark">
                Book a free consultation<ArrowRight size={16} aria-hidden="true" />
              </button>
            </li>
            <li>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-between rounded-md border border-line px-3 text-[15px] transition-colors hover:border-blue hover:text-blue">
                Message us on WhatsApp<ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
          </>)}
        </div>
      )}

      {/* the robot */}
      <button
        onClick={toggle}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        title={robot.draggable ? 'Click for quick links. Drag to move me.' : undefined}
        aria-expanded={open}
        aria-label={open ? 'Close JSK assistant' : 'Open JSK assistant: quick links'}
        className={`robot block cursor-pointer rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue ${hop ? 'robot-hop' : ''} ${open ? 'robot-open' : ''}`}
      >
        <svg viewBox="0 0 100 205" className="h-[104px] w-[51px] md:h-[132px] md:w-[64px]" aria-hidden="true">
          {/* floor shadow, stretches with speed */}
          <ellipse className="robot-shadow" cx="50" cy="196" rx="30" ry="5.5" fill="#14110f" opacity=".12" />
          {/* base */}
          <path d="M30 140 L35 186 Q50 191 65 186 L70 140 Z" fill="#fff" stroke="#cfd3dc" strokeWidth="1.5" />
          <path d="M34 176 Q50 181 66 176" fill="none" stroke="#cfd3dc" strokeWidth="1.2" />
          {/* left arm */}
          <g className="robot-arm-l">
            <rect x="6" y="76" width="12" height="52" rx="6" fill="#fff" stroke="#cfd3dc" strokeWidth="1.5" />
          </g>
          {/* torso */}
          <rect x="22" y="71" width="56" height="72" rx="20" fill="#fff" stroke="#cfd3dc" strokeWidth="1.5" />
          <rect x="35" y="88" width="30" height="20" rx="6" fill="#14110f" />
          <rect x="41" y="96.5" width="18" height="3" rx="1.5" fill="#7fd7ff" className="robot-led" />
          <circle cx="50" cy="124" r="2.4" fill="#1d2bd8" />
          {/* right arm (waves) */}
          <g className="robot-arm">
            <rect x="82" y="76" width="12" height="52" rx="6" fill="#fff" stroke="#cfd3dc" strokeWidth="1.5" />
          </g>
          {/* neck */}
          <rect x="44" y="63" width="12" height="9" fill="#e3e6ec" />
          {/* head */}
          <g className="robot-head">
            <rect x="20" y="10" width="60" height="55" rx="24" fill="#fff" stroke="#cfd3dc" strokeWidth="1.5" />
            <rect x="15" y="30" width="6" height="16" rx="3" fill="#e3e6ec" />
            <rect x="79" y="30" width="6" height="16" rx="3" fill="#e3e6ec" />
            <rect x="28" y="23" width="44" height="29" rx="13" fill="#14110f" />
            <g className="robot-eyes">
              <g className={blink ? 'robot-blink' : ''} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="37" y="31.5" width="8" height="12" rx="4" fill="#7fd7ff" className="robot-eye" />
                <rect x="55" y="31.5" width="8" height="12" rx="4" fill="#7fd7ff" className="robot-eye" />
              </g>
            </g>
            <circle cx="69" cy="17" r="1.8" fill="#4ade80" className="robot-led" />
          </g>
        </svg>
      </button>
    </div>
  )
}
