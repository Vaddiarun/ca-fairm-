import { Calculator, HardHat, CircleCheck, ArrowRight } from 'lucide-react'
import { businessServices } from '../data/site'

const icons = { Calculator, HardHat }

const ask = (need) => window.dispatchEvent(new CustomEvent('jsk:book', { detail: { need } }))

export default function BusinessServices() {
  return (
    <section id="business-services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-[15px] font-medium text-blue">Business services</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Beyond technology: finance and manpower, handled.</h2>
          </div>
          <p className="max-w-xl text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            Alongside software and IT staffing, JSK runs the everyday work that keeps a business moving: your accounts and
            compliance, and the people on your shop floor, site or office.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {businessServices.map((svc) => {
            const Icon = icons[svc.icon] ?? Calculator
            return (
              <article key={svc.id} className="flex flex-col rounded-lg border border-line bg-white p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-ink text-white"><Icon size={22} aria-hidden="true" /></span>
                  <h3 className="font-serif text-[26px] font-medium leading-tight">{svc.name}</h3>
                </div>
                <p className="mt-4 text-[16px] leading-relaxed text-slate-600">{svc.intro}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
                  {svc.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[15px] leading-snug">
                      <CircleCheck size={17} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />{it}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <button onClick={() => ask(svc.need)} className="inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3 font-medium text-white transition-colors hover:bg-blue-dark">
                    Get a quote <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
