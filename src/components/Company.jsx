import { company, leadership } from '../data/site'

export default function Company() {
  const facts = [['Incorporated', 'Private Limited, 2026'], ['Registered office', 'Hyderabad, Telangana'], ['Engagements', 'Fixed-price projects and dedicated teams'], ['Ownership', 'Your code, your cloud, your data']]
  return (
    <section id="company" className="border-t border-line bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h2 className="font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">An independent company, accountable for what it ships</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-slate-600">
            {company.legalName} is a self-funded technology company based in Hyderabad. We have no investors to answer to,
            only clients, and that keeps us focused on building things that work, on time and on budget.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
            You work directly with the people building your product: engineers and designers who will still be there after launch.
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-white p-5"><dt className="text-[13px] text-slate-500">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="lg:pt-3">
          <h3 className="text-[13px] font-medium text-slate-500">Our team</h3>
          <ul className="mt-4 border-t border-ink">
            {leadership.map((l) => (
              <li key={l.name} className="flex items-center gap-4 border-b border-line py-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink font-serif text-[17px] text-white">{l.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                <div>
                  <p className="font-serif text-[20px] font-medium">{l.name}</p>
                  <p className="text-[14px] text-slate-500">{l.role}</p>
                  {l.phone && <a href={`tel:${l.phone.replace(/\s/g, '')}`} className="text-[14px] text-blue hover:underline">{l.phone}</a>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
