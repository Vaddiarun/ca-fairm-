import { Check } from 'lucide-react'
import { work } from '../data/site'
import { CourtLifeDashboard, GoHomeyyUser, GoHomeyyChef, AssistChat, FlowBuilder, HRPortal } from './Mockups'

function CaseText({ p, dark = false }) {
  const muted = dark ? 'text-slate-300' : 'text-slate-600'
  return (
    <div>
      <p className={`text-[14px] font-medium ${dark ? 'text-[#8f98ff]' : 'text-blue'}`}>{p.name} · {p.sector}</p>
      <h3 className={`mt-4 font-serif text-[30px] font-medium leading-[1.1] tracking-tight sm:text-[36px] ${dark ? 'text-white' : ''}`}>{p.title}</h3>
      <p className={`mt-5 text-[17px] leading-relaxed ${muted}`}>{p.text}</p>
      <ul className="mt-7 space-y-3">
        {p.points.map((pt) => (
          <li key={pt} className={`flex gap-3 text-[15.5px] ${dark ? 'text-slate-200' : 'text-ink'}`}>
            <Check size={18} className={`mt-0.5 shrink-0 ${dark ? 'text-[#8f98ff]' : 'text-blue'}`} aria-hidden="true" />{pt}
          </li>
        ))}
      </ul>
      <p className={`mt-7 border-t pt-5 text-[14px] ${dark ? 'border-white/15 text-slate-400' : 'border-line text-slate-500'}`}>
        Built with {p.stack.join(', ')}
      </p>
    </div>
  )
}

export default function Work() {
  const { courtlife, gohomeyy, assist, flow, hr } = work
  return (
    <section id="work">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="pt-24 sm:pt-28">
          <h2 className="max-w-3xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Selected work</h2>
          <p className="mt-4 max-w-2xl text-[17px] text-slate-600">Products and platforms we have designed, built and launched. Screens are shown with sample data.</p>
        </div>

        {/* Court Life */}
        <article className="grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
          <CaseText p={courtlife} />
          <CourtLifeDashboard />
        </article>
      </div>

      {/* GoHomeyy */}
      <article className="bg-[#fff4ec]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 lg:py-28">
          <div className="flex justify-center gap-5 lg:order-1">
            <div className="text-center"><GoHomeyyUser /><p className="mt-4 text-[13px] text-slate-600">Customer app</p></div>
            <div className="hidden pt-12 text-center sm:block"><GoHomeyyChef /><p className="mt-4 text-[13px] text-slate-600">Chef app</p></div>
          </div>
          <div className="lg:order-2"><CaseText p={gohomeyy} /></div>
        </div>
      </article>

      {/* JSK Assist */}
      <article className="bg-night">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-28">
          <CaseText p={assist} dark />
          <AssistChat />
        </div>
      </article>

      {/* JSK Flow */}
      <article className="bg-mist">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-28">
          <div className="lg:order-1"><FlowBuilder /></div>
          <div className="lg:order-2"><CaseText p={flow} /></div>
        </div>
      </article>

      {/* HR Portal */}
      <article>
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 lg:py-28">
          <CaseText p={hr} />
          <HRPortal />
        </div>
      </article>
    </section>
  )
}
