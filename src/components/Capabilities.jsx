import { capabilities } from '../data/site'

export default function Capabilities() {
  return (
    <section id="capabilities" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-end">
          <h2 className="font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">One team for every layer of your product</h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            Most projects need more than one skill. We bring engineering, AI, design, hardware and enterprise systems
            together, so you don’t have to coordinate five vendors.
          </p>
        </div>

        <ul className="mt-16 border-t border-ink">
          {capabilities.map((c) => (
            <li key={c.name} className="group grid gap-3 border-b border-line py-8 transition-colors hover:bg-mist/60 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-10 md:px-3">
              <h3 className="font-serif text-[24px] font-medium leading-tight group-hover:text-blue">{c.name}</h3>
              <p className="text-[16px] leading-relaxed text-slate-600">{c.text}</p>
              <p className="text-[14px] leading-relaxed text-slate-500">{c.stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
