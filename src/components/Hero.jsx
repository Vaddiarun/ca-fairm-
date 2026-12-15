import { ArrowRight } from 'lucide-react'
import { CourtLifeDashboard, GoHomeyyUser } from './Mockups'

const disciplines = ['Full-stack engineering', 'AI agents & chatbots', 'UI / UX design', 'IoT & embedded', 'SAP & enterprise', 'Cloud & automation', 'IT, SAP & Microsoft skill pooling', 'Accounting & finance', 'Manpower services']

export default function Hero() {
  return (
    <section id="top" className="pt-[72px]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:pt-24">
        <div>
          <p className="text-[15px] font-medium text-blue">Technology partner · Hyderabad, India</p>
          <h1 className="mt-5 font-serif text-[40px] font-medium leading-[1.05] tracking-tight sm:text-[52px]">
            We design, build and run the software your business depends on.
          </h1>
          <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-slate-600">
            JSK Associates Consulting is an engineering team of full-stack developers, AI engineers, designers, and embedded and SAP specialists.
            We take products from first sketch to production, and stay to keep them running.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-blue px-6 py-3.5 font-medium text-white transition-colors hover:bg-blue-dark">
              Discuss your project <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#work" className="inline-flex items-center justify-center rounded-md border border-ink/15 px-6 py-3.5 font-medium transition-colors hover:border-ink">
              View our work
            </a>
          </div>
        </div>

        <div className="relative sm:pb-10 lg:pb-0">
          <div className="lg:mr-24"><CourtLifeDashboard /></div>
          <div className="absolute -bottom-6 right-0 hidden origin-bottom-right scale-[.82] sm:block lg:-bottom-16 lg:scale-90"><GoHomeyyUser /></div>
          <p className="mt-3 text-[12px] text-slate-400">Court Life and GoHomeyy, shown with sample data</p>
        </div>
      </div>

      <div className="border-y border-line bg-mist">
        <ul className="mx-auto flex max-w-[1240px] flex-wrap justify-start sm:justify-between gap-x-8 gap-y-3 px-5 py-6 text-[14px] text-slate-600 sm:px-8">
          {disciplines.map((d) => <li key={d} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-blue" aria-hidden="true" />{d}</li>)}
        </ul>
      </div>
    </section>
  )
}
