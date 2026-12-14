import {
  Layers, Atom, Server, Coffee, Terminal, Hash, Smartphone, BrainCircuit, Database, Code2, Landmark,
  Package, ShoppingCart, Settings2, Bug, Infinity as InfinityIcon, Cloud, PenTool, ClipboardList, ChartColumn,
  Cpu, UserCheck, Users, Repeat, ArrowRight, FileText, Search, MessageSquare, Rocket,
  CloudCog, ChartPie, AppWindow, Workflow, Building2, Share2, LayoutGrid, DatabaseZap, Bot, ShieldCheck,
} from 'lucide-react'

// Roles we can supply. Edit freely: label + icon.
const rowA = [
  ['Full-stack developers', Layers], ['React / Next.js', Atom], ['Node.js', Server], ['Java', Coffee],
  ['Python', Terminal], ['.NET', Hash], ['Mobile (Android / iOS)', Smartphone], ['AI / ML engineers', BrainCircuit],
  ['Data engineers', Database], ['Cloud engineers', Cloud], ['IoT & embedded', Cpu],
]
const rowB = [
  ['SAP ABAP', Code2], ['SAP FICO', Landmark], ['SAP MM', Package], ['SAP SD', ShoppingCart], ['SAP Basis', Settings2],
  ['QA & testing', Bug], ['DevOps', InfinityIcon], ['UI / UX designers', PenTool], ['Project managers', ClipboardList],
  ['Business analysts', ChartColumn],
]
const rowC = [
  ['Microsoft Azure', CloudCog], ['Power BI', ChartPie], ['Power Apps', AppWindow], ['Power Automate', Workflow],
  ['Dynamics 365', Building2], ['SharePoint', Share2], ['Microsoft 365 & Teams', LayoutGrid], ['SQL Server', DatabaseZap],
  ['Azure DevOps', InfinityIcon], ['Copilot Studio', Bot], ['Microsoft security (Entra / Intune)', ShieldCheck],
]

const models = [
  { icon: UserCheck, title: 'Contract resources', text: 'Add one or more pre-vetted specialists to your team for a fixed period. They follow your processes and tools.' },
  { icon: Users, title: 'Dedicated team', text: 'A full pod of developers, QA and a lead working only on your product, managed by us and reporting to you.' },
  { icon: Repeat, title: 'Contract-to-hire', text: 'Work with a professional on contract first, then bring them onto your payroll when you are sure of the fit.' },
]

const steps = [
  { icon: FileText, title: 'Share your need', text: 'Tell us the role, skills, experience and duration.' },
  { icon: Search, title: 'Get matched profiles', text: 'We shortlist candidates who fit your stack and budget.' },
  { icon: MessageSquare, title: 'Interview', text: 'You interview the candidates and choose who joins.' },
  { icon: Rocket, title: 'Onboard', text: 'They join your team and start work, and we stay in touch to make sure it goes well.' },
]

function Chip({ label, Icon }) {
  return (
    <li className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-white py-2.5 pl-3 pr-5 text-[15px] shadow-[0_1px_0_rgba(13,14,24,.04)]">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-blue/[0.08] text-blue"><Icon size={17} aria-hidden="true" /></span>
      {label}
    </li>
  )
}

function Marquee({ items, reverse = false }) {
  return (
    <div className="marquee group relative overflow-hidden">
      <ul className={`marquee-track flex w-max gap-3 py-1.5 ${reverse ? 'marquee-reverse' : ''}`}>
        {[...items, ...items].map(([label, Icon], k) => (
          <Chip key={label + k} label={label} Icon={Icon} />
        ))}
      </ul>
    </div>
  )
}

export const requestProfiles = () =>
  window.dispatchEvent(new CustomEvent('jsk:book', { detail: { need: 'IT, SAP or Microsoft resources' } }))

export default function SkillPool() {
  return (
    <section id="skill-pooling" className="overflow-x-clip bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-[15px] font-medium text-blue">IT, SAP & Microsoft skill pooling</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Need skilled people? We’ll staff your team.</h2>
          </div>
          <p className="max-w-xl text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            From full-stack developers to SAP and Microsoft specialists, we provide pre-vetted professionals who fit your stack,
            your budget and your way of working, for a few months or for the long run.
          </p>
        </div>
      </div>

      {/* moving role strips: full width */}
      <div className="mt-14 space-y-3" aria-label="Roles we provide">
        <span className="sr-only">{[...rowA, ...rowB, ...rowC].map(([l]) => l).join(', ')}</span>
        <div aria-hidden="true"><Marquee items={rowA} /></div>
        <div aria-hidden="true"><Marquee items={rowB} reverse /></div>
        <div aria-hidden="true"><Marquee items={rowC} /></div>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* engagement models */}
        <h3 className="mt-20 text-[13px] font-medium text-slate-500">Ways to work with us</h3>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {models.map(({ icon: I, title, text }) => (
            <li key={title} className="bg-white p-7">
              <I size={24} className="text-blue" aria-hidden="true" />
              <h4 className="mt-4 font-serif text-[22px] font-medium">{title}</h4>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ul>

        {/* how it works */}
        <h3 className="mt-16 text-[13px] font-medium text-slate-500">How it works</h3>
        <ol className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: I, title, text }, k) => (
            <li key={title} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white"><I size={19} aria-hidden="true" /></span>
                {k < steps.length - 1 && <span className="hidden h-px flex-1 bg-slate-300 lg:block" aria-hidden="true" />}
              </div>
              <h4 className="mt-4 text-[17px] font-semibold">{title}</h4>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <button onClick={requestProfiles} className="inline-flex items-center justify-center gap-2 rounded-md bg-blue px-6 py-3.5 font-medium text-white transition-colors hover:bg-blue-dark">
            Request profiles <ArrowRight size={17} aria-hidden="true" />
          </button>
          <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-ink/15 bg-white px-6 py-3.5 font-medium transition-colors hover:border-ink">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  )
}
