import { approach } from '../data/site'

export default function Approach() {
  return (
    <section id="approach" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">How a project with us runs</h2>
        <p className="mt-4 max-w-2xl text-[17px] text-slate-600">Fixed scope, fixed price, and a working demo every week. You always know where things stand.</p>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a) => (
            <li key={a.title} className="bg-white p-7">
              <p className="text-[13px] font-medium text-blue">{a.when}</p>
              <h3 className="mt-3 font-serif text-[22px] font-medium">{a.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{a.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
