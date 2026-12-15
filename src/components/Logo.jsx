import BrandLogo from './BrandLogo'

// Header / footer logo
export default function Logo({ light = false }) {
  return (
    <a href="#top" aria-label="JSK Associates Consulting, home" className="inline-flex items-center">
      <BrandLogo variant={light ? 'full' : 'mark'} light={light} className={light ? 'h-16 w-auto' : 'h-10 w-auto'} />
    </a>
  )
}
