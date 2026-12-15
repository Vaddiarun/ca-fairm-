import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { visionSlides, visionAutoplayMs } from '../data/site'
import { GrowthArt, ShipArt, AiArt, ChatArt, CloudArt, MonitorArt } from './VisionArt'

const arts = { growth: GrowthArt, ship: ShipArt, ai: AiArt, chat: ChatArt, cloud: CloudArt, monitor: MonitorArt }

// "**bold**" → <strong>
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong> : part,
  )
}

function Visual({ slide }) {
  const Main = arts[slide.art] ?? GrowthArt
  const Small = arts[slide.smallArt] ?? ShipArt
  return (
    <div className="relative pb-20 pl-6 sm:pb-24 sm:pl-12">
      <div className="aspect-[16/11] overflow-hidden rounded-3xl bg-night shadow-[0_30px_80px_-30px_rgba(13,14,24,.45)]">
        {slide.main
          ? <img src={slide.main} alt={slide.mainAlt} className="h-full w-full object-cover" style={{ objectPosition: slide.mainPos || '50% 50%' }} loading="lazy" />
          : <Main />}
      </div>
      <div className="absolute bottom-0 left-0 w-[58%] overflow-hidden rounded-2xl border-[6px] border-white bg-white shadow-[0_24px_60px_-20px_rgba(13,14,24,.35)]">
        <div className="aspect-[3/2]">
          {slide.small
            ? <img src={slide.small} alt={slide.smallAlt} className="h-full w-full object-cover" style={{ objectPosition: slide.smallPos || '50% 35%' }} loading="lazy" />
            : <Small />}
        </div>
      </div>
    </div>
  )
}

export default function Vision() {
  const n = visionSlides.length
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const [progressKey, setProgressKey] = useState(0)
  const reduce = useRef(false)

  useEffect(() => { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduce.current) setPlaying(false) }, [])

  const go = useCallback((to) => { setI(((to % n) + n) % n); setProgressKey((k) => k + 1) }, [n])

  // Auto-advance; pauses on hover/focus and when the tab is hidden
  useEffect(() => {
    if (!playing || hover || n < 2) return
    const t = setTimeout(() => { if (!document.hidden) go(i + 1) }, visionAutoplayMs)
    return () => clearTimeout(t)
  }, [i, playing, hover, n, go, progressKey])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
  }

  // Touch swipe
  const touch = useRef(null)
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touch.current === null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1)
    touch.current = null
  }

  return (
    <section
      id="vision"
      className="overflow-x-clip py-24 sm:py-28"
      aria-roledescription="carousel"
      aria-label="About JSK"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* all slides share one grid cell, so the section keeps the height of the tallest */}
        <div className="grid">
          {visionSlides.map((s, k) => {
            const on = k === i
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${n}`}
                aria-hidden={!on}
                inert={!on}
                className={`col-start-1 row-start-1 grid items-center gap-16 transition-all duration-700 ease-out lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 ${on ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'}`}
              >
                <Visual slide={s} />
                <div>
                  <h2 className="font-serif text-[36px] font-medium leading-[1.06] tracking-tight sm:text-[48px]">{s.title}</h2>
                  {s.text.map((p) => <p key={p} className="mt-5 text-[17px] leading-relaxed text-slate-600"><Rich text={p} /></p>)}
                  {s.cta && (
                    <Link to={s.cta.href} className="mt-9 inline-flex items-center gap-2 rounded-md bg-blue px-6 py-3.5 font-medium text-white transition-colors hover:bg-blue-dark">
                      {s.cta.label} <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* controls */}
        {n > 1 && (
          <div className="mt-10 flex items-center gap-4 lg:ml-[calc(50%+2.5rem)]">
            <button onClick={() => go(i - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink" aria-label="Previous slide"><ChevronLeft size={20} /></button>
            <div className="flex items-center gap-2">
              {visionSlides.map((s, k) => (
                <button key={s.title} onClick={() => go(k)} aria-label={`Go to slide ${k + 1}: ${s.title}`} aria-current={k === i} className="relative h-11 w-11 sm:w-14">
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-line">
                    {k === i && (
                      <span
                        key={progressKey}
                        className={`block h-full rounded-full bg-blue ${playing && !hover ? 'vision-progress' : 'w-full'}`}
                        style={{ animationDuration: `${visionAutoplayMs}ms` }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button onClick={() => go(i + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink" aria-label="Next slide"><ChevronRight size={20} /></button>
            <button onClick={() => setPlaying((p) => !p)} className="ml-1 grid h-11 w-11 place-items-center rounded-full text-slate-500 hover:bg-mist" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
