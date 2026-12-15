import { Link } from 'react-router-dom'
import Logo from './Logo'
import { company, nav, capabilities, businessServices } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-night text-slate-400">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">Software, AI, SAP and Microsoft services, IT staffing, accounting and manpower solutions for businesses in India and abroad.</p>
          <p className="mt-5 text-[15px]"><a href={`mailto:${company.email}`} className="text-white hover:underline">{company.email}</a><br />{company.phone}<br /><span className="text-slate-500">HR & careers:</span> <a href={`mailto:${company.hrEmail}`} className="text-white hover:underline">{company.hrEmail}</a></p>
        </div>
        <div>
          <p className="text-[14px] font-medium text-white">Company</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">{nav.map((n) => <li key={n.href}><Link to={n.href} className="hover:text-white">{n.label}</Link></li>)}<li><Link to="/#contact" className="hover:text-white">Contact</Link></li><li><Link to="/ca-firm" className="hover:text-white">CA & Tax Services</Link></li></ul>
        </div>
        <div>
          <p className="text-[14px] font-medium text-white">Capabilities</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">{capabilities.map((c) => <li key={c.name}><Link to="/#what-we-do" className="hover:text-white">{c.name}</Link></li>)}{businessServices.map((b) => <li key={b.id}><Link to="/#business-services" className="hover:text-white">{b.name.replace(' Services', '')}</Link></li>)}</ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 text-[13px] sm:px-8 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
          <p>CIN {company.cin} · Registered office: Chandanagar, Hyderabad 500050</p>
        </div>
      </div>
    </footer>
  )
}
