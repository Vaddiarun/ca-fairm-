import { Link, useLocation } from 'react-router-dom'
import BrandLogo from './BrandLogo'

// Header / footer logo
export default function Logo({ light = false }) {
  const { pathname } = useLocation()
  const toTop = () => { if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return (
    <Link to="/" onClick={toTop} aria-label="JSK Associates Consulting, home" className="inline-flex items-center">
      <BrandLogo variant={light ? 'full' : 'mark'} light={light} className={light ? 'h-16 w-auto' : 'h-10 w-auto'} />
    </Link>
  )
}
