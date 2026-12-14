import { ArrowRight } from 'lucide-react'
import { briefs } from '../data/site'

export default function Briefs() {
  return (
    <section className="bg-blue text-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:py-28">
        <div>
          <h2 className="font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Bring us the problem. We’ll bring the right team.</h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/80">
            Web or mobile, AI or hardware, a new product or an old system that needs fixing: if it runs on software, we can help. Here are some of the briefs we take on.
          </p>
          <a href="#contact" className="mt-9 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 font-medium text-blue transition-colors hover:bg-white/90">
            Tell us about yours <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <ul className="grid content-start gap-x-10 sm:grid-cols-2">
          {briefs.map((b) => <li key={b} className="border-b border-white/20 py-4 text-[16px] leading-snug">{b}</li>)}
        </ul>
      </div>
    </section>
  )
}
