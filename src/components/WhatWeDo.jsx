import { Code2, BrainCircuit, PenTool, Boxes, LayoutGrid, Cloud, Cpu, Users, Calculator, HeartPulse, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { whatWeDo } from '../data/site'

const icons = { Code2, BrainCircuit, PenTool, Boxes, LayoutGrid, Cloud, Cpu, Users, Calculator, HeartPulse }

// Shown until a real photo is set for the card
function Placeholder({ icon }) {
  const Icon = icons[icon] ?? Code2
  return (
    <div className="relative grid h-full w-full place-items-center bg-[linear-gradient(135deg,#0b1233_0%,#14206b_60%,#1d2bd8_100%)]">
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden="true" />
      <Icon size={36} strokeWidth={1.25} className="relative text-white/85" aria-hidden="true" />
    </div>
  )
}

// Shows the card photo, or the placeholder if the photo is missing
function CardImage({ src, icon }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <div className="h-full w-full transition-transform duration-500 group-hover:scale-105"><Placeholder icon={icon} /></div>
  return <img src={src} alt="" onError={() => setFailed(true)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
}

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="text-[15px] font-medium text-blue">What we do</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Technology and business services, under one roof.</h2>
          </div>
          <p className="max-w-xl text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            We help businesses build, connect and run what they depend on, from software, AI and SAP to the people and
            processes behind them, from first plan to long-term support.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {whatWeDo.map((s, i) => (
            <li key={s.id}>
              <a href={s.link} className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(13,14,24,.35)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue">
                <div className="aspect-[4/3] overflow-hidden">
                  <CardImage src={s.image} icon={s.icon} />
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <p className="text-[9.5px] font-medium tracking-wide text-slate-500 sm:text-[11px]">
                    {String(i + 1).padStart(2, '0')} / {s.category.toUpperCase()}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[15px] font-medium leading-snug sm:mt-2 sm:text-[18px] group-hover:text-blue">{s.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-slate-600 sm:mt-2 sm:text-[14px] sm:leading-relaxed">{s.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] sm:gap-1.5 sm:pt-4 sm:text-[14px] font-medium text-blue">
                    Explore <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
