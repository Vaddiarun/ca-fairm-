import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { Link, NavLink } from 'react-router-dom'
import { nav, solutions } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled || open ? 'shadow-[0_1px_0_#e3e5ea]' : ''}`}>
      <nav className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-9 md:flex">
          {nav.map((n) => <li key={n.href}><NavLink to={n.href} end className={({ isActive }) => `text-[15px] transition-colors hover:text-ink ${isActive && !n.href.includes('#') ? 'font-medium text-ink' : 'text-slate-600'}`}>{n.label}</NavLink></li>)}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <Link to={solutions[0].href} className="rounded-md border border-[#d9a63a] px-4 py-2.5 text-[14px] font-medium text-[#8a6212] transition-colors hover:bg-[#d9a63a] hover:text-white">CA & Tax</Link>
          <Link to="/#contact" className="rounded-md bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-blue">Discuss a project</Link>
        </div>
        <button className="grid h-11 w-11 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-line px-5 pb-6 md:hidden">
          {nav.map((n) => <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-base">{n.label}</Link>)}
          <Link to={solutions[0].href} className="mt-5 block rounded-md border border-[#d9a63a] py-3 text-center font-medium text-[#8a6212]">CA & Tax Services</Link>
          <Link to="/#contact" onClick={() => setOpen(false)} className="mt-3 block rounded-md bg-ink py-3 text-center font-medium text-white">Discuss a project</Link>
        </div>
      )}
    </header>
  )
}
