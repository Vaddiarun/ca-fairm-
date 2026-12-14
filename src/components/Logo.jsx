import LogoMark from './LogoMark'

// JSK logo: hexagon network symbol + JSK wordmark
export default function Logo({ light = false }) {
  return (
    <a href="#top" aria-label="JSK Associates Consulting, home" className="inline-flex items-center gap-2.5">
      <LogoMark size={38} />
      <span className={`font-logo text-[26px] font-bold leading-none tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>JSK</span>
    </a>
  )
}
