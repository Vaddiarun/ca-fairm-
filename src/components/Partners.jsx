import { ArrowUpRight } from 'lucide-react'
import { partners } from '../data/site'

export default function Partners() {
  return (
    <section id="partners" className="border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Our partners</h2>
        <p className="mt-4 max-w-2xl text-[17px] text-slate-600">We team up with established firms so clients get the right expertise for projects of any size.</p>
        <ul className="mt-12 border-t border-ink">
          {partners.map((p) => (
            <li key={p.name} className="grid gap-6 border-b border-line py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
              <div>
                {p.logo ? (
                  <a href={p.url} target="_blank" rel="noreferrer" className="flex h-36 items-center justify-center rounded-lg bg-night px-8 transition-opacity hover:opacity-90">
                    <img src={p.logo} alt={p.name} className="h-auto w-full max-w-[300px]" loading="lazy" />
                  </a>
                ) : (
                  <p className="font-serif text-[30px] font-medium leading-tight">{p.name}</p>
                )}
                <p className="mt-4 text-[14px] text-blue">{p.focus}</p>
              </div>
              <div>
                <p className="text-[17px] leading-relaxed text-slate-600">{p.text}</p>
                <a href={p.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 font-medium text-ink hover:text-blue">
                  laderatechnology.com <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
