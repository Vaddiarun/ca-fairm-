import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Code2, Building2, Briefcase, Handshake, ShieldCheck, Users, Target, Eye } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Robot from './components/Robot'
import { company, leadership, approach, partners } from './data/site'

const TITLE = 'About us | JSK Associates Consulting – Hyderabad'

const pillars = [
  {
    icon: Code2,
    title: 'Technology',
    text: 'Full-stack web and mobile products, AI agents and automation, UI/UX design, and IoT and embedded systems.',
    link: { to: '/#what-we-do', label: 'What we build' },
  },
  {
    icon: Building2,
    title: 'Enterprise & talent',
    text: 'SAP and Microsoft consulting, plus IT, SAP, Microsoft and full-stack professionals placed into your team through skill pooling.',
    link: { to: '/#skill-pooling', label: 'Skill pooling' },
  },
  {
    icon: Briefcase,
    title: 'Business services',
    text: 'Accounting and finance, manpower supply, and chartered accountant and tax services through our CA practice.',
    link: { to: '/ca-firm', label: 'CA & Tax services' },
  },
]

const values = [
  { icon: Handshake, title: 'Straight talk', text: 'We tell you what to build, what not to build and what it will really cost, before any work starts.' },
  { icon: ShieldCheck, title: 'You own it', text: 'Code, cloud accounts and data belong to you from day one. No lock-in, no hidden licences.' },
  { icon: Users, title: 'Small, senior teams', text: 'You speak directly to the people doing the work, not a chain of account managers.' },
  { icon: Target, title: 'Results over hours', text: 'Fixed scopes, weekly demos and clear milestones, so progress is something you can see.' },
]

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export default function AboutPage() {
  useEffect(() => { document.title = TITLE }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main" className="pt-[72px]">
        {/* Intro */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="text-[14px] font-medium text-blue">About us</p>
              <h1 className="mt-4 font-serif text-[40px] font-medium leading-[1.04] tracking-tight sm:text-[58px]">
                Technology and business services, under one accountable roof
              </h1>
              <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-slate-600">
                {company.legalName} is a Hyderabad company that builds software and AI for growing businesses,
                supplies skilled IT and enterprise talent, and handles the finance, manpower and tax work that keeps a company running.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-blue px-6 py-3.5 font-medium text-white transition-colors hover:bg-blue-dark">
                  Talk to us <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/#work" className="inline-flex items-center justify-center rounded-md border border-ink/15 px-6 py-3.5 font-medium transition-colors hover:border-ink">
                  See our work
                </Link>
              </div>
            </div>
            <div className="relative">
              <img src="/images/vision-small.jpg" alt="The JSK team working together" className="aspect-[4/3] w-full rounded-xl object-cover" />
              <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 divide-x divide-line rounded-lg border border-line bg-white text-center shadow-[0_12px_32px_-12px_rgba(20,17,15,0.25)] sm:left-auto sm:right-[-1rem] sm:w-[360px]">
                {[[String(company.founded), 'Founded'], ['Hyderabad', 'Head office'], ['3', 'Service lines']].map(([v, k]) => (
                  <div key={k} className="px-3 py-4">
                    <p className="font-serif text-[22px] font-medium leading-none">{v}</p>
                    <p className="mt-1.5 text-[12px] text-slate-500">{k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <h2 className="font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Who we are</h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-slate-600">
              <p>
                JSK was started in {company.founded} as a self-funded company. We have no investors to answer to, only clients,
                and that keeps us focused on work that pays off for the people who hire us.
              </p>
              <p>
                Our team has built products people use every day, such as <span className="text-ink">Court Life</span>, a case
                management platform for advocates, and <span className="text-ink">GoHomeyy</span>, a home-food marketplace with
                separate apps for customers and chefs. Alongside client work we build our own AI products: JSK Assist,
                JSK Flow and an HR portal.
              </p>
              <p>
                Most growing businesses need more than one kind of help. So beside engineering we offer SAP and Microsoft consulting,
                skilled professionals on demand, and accounting, manpower and tax services. One partner, one point of contact,
                and one team that knows your business.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & vision */}
        <section className="bg-night py-24 text-white sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-px overflow-hidden rounded-xl bg-white/10 md:grid-cols-2">
            {[
              { icon: Target, label: 'Our mission', text: 'To give growing businesses dependable technology, talent and business support, delivered honestly, at a fair price, and owned by them.' },
              { icon: Eye, label: 'Our vision', text: 'To be the partner companies in India and abroad call first, whether they need a product built, a team extended or their books in order.' },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="bg-night p-8 sm:p-12">
                <Icon size={26} className="text-[#d9a63a]" aria-hidden="true" />
                <h2 className="mt-6 text-[14px] font-medium uppercase tracking-[0.14em] text-slate-400">{label}</h2>
                <p className="mt-4 font-serif text-[26px] leading-snug sm:text-[30px]">{text}</p>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* What we bring together */}
        <section className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Three service lines, one team</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {pillars.map(({ icon: Icon, title, text, link }) => (
                <div key={title} className="flex flex-col rounded-xl border border-line p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-blue/10 text-blue"><Icon size={22} aria-hidden="true" /></span>
                  <h3 className="mt-6 font-serif text-[24px] font-medium">{title}</h3>
                  <p className="mt-3 grow text-[16px] leading-relaxed text-slate-600">{text}</p>
                  <Link to={link.to} className="mt-6 inline-flex items-center gap-1.5 font-medium text-blue hover:underline">
                    {link.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-line bg-mist py-24 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">What we stand for</h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-white p-7">
                  <Icon size={22} className="text-blue" aria-hidden="true" />
                  <h3 className="mt-5 text-[18px] font-medium">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="py-24 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">How we work with you</h2>
            <ol className="mt-12 grid gap-8 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {approach.map((a, i) => (
                <li key={a.title}>
                  <p className="text-[13px] text-slate-500">{String(i + 1).padStart(2, '0')} · {a.when}</p>
                  <h3 className="mt-2 font-serif text-[22px] font-medium">{a.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Team */}
        <section className="border-t border-line bg-mist py-24 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="max-w-2xl font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">The people you'll work with</h2>
            <p className="mt-4 max-w-2xl text-[17px] text-slate-600">Call any of us directly. For careers and HR, write to <a href={`mailto:${company.hrEmail}`} className="text-blue hover:underline">{company.hrEmail}</a>.</p>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((l) => (
                <li key={l.name} className="rounded-xl border border-line bg-white p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-ink font-serif text-[19px] text-white">{initials(l.name)}</span>
                  <p className="mt-5 font-serif text-[21px] font-medium leading-snug">{l.name}</p>
                  <p className="mt-1 text-[14px] text-slate-500">{l.role}</p>
                  {l.phone && <a href={`tel:${l.phone.replace(/\s/g, '')}`} className="mt-3 inline-block text-[15px] text-blue hover:underline">{l.phone}</a>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Partner + company details */}
        <section className="py-24 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
            {partners[0] && (
              <div>
                <h2 className="font-serif text-[30px] font-medium leading-tight sm:text-[36px]">Our partner</h2>
                <a href={partners[0].url} target="_blank" rel="noreferrer" className="mt-8 flex h-32 items-center justify-center rounded-lg bg-night px-8 transition-opacity hover:opacity-90">
                  <img src={partners[0].logo} alt={partners[0].name} className="h-auto w-full max-w-[260px]" loading="lazy" />
                </a>
                <p className="mt-5 text-[16px] leading-relaxed text-slate-600">{partners[0].text}</p>
                <a href={partners[0].url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-medium hover:text-blue">
                  laderatechnology.com <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            )}
            <div>
              <h2 className="font-serif text-[30px] font-medium leading-tight sm:text-[36px]">Company details</h2>
              <dl className="mt-8 divide-y divide-line border-y border-line text-[15px]">
                {[
                  ['Legal name', company.legalName],
                  ['Type', 'Private Limited Company'],
                  ['Incorporated', `February ${company.founded}`],
                  ['CIN', company.cin],
                  ['Registered office', company.address.join(', ')],
                  ['Email', <a key="e" href={`mailto:${company.email}`} className="text-blue hover:underline">{company.email}</a>],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-4 sm:grid-cols-[160px_minmax(0,1fr)]">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue py-20 text-white">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-[32px] font-medium leading-tight sm:text-[40px]">Have something in mind?</h2>
              <p className="mt-3 text-[17px] text-white/80">Tell us about it. The first conversation is free and comes with honest advice.</p>
            </div>
            <Link to="/#contact" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-6 py-3.5 font-medium text-blue transition-colors hover:bg-white/90">
              Discuss a project <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <Robot />
    </>
  )
}
