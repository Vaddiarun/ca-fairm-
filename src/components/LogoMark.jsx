// JSK symbol: a hexagon holding a small AI network (three connected nodes).
export default function LogoMark({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
      <path d="M40 2 L73 21 L73 59 L40 78 L7 59 L7 21 Z" fill="#1d2bd8" />
      <path d="M40 2 L73 21 L40 40 Z" fill="#2f3ff0" />
      <path d="M40 23 L24 50 L56 50 Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="40" cy="23" r="7" fill="#fff" />
      <circle cx="24" cy="50" r="7" fill="#fff" />
      <circle cx="56" cy="50" r="7" fill="#fff" />
      <circle cx="40" cy="23" r="2.6" fill="#1d2bd8" />
    </svg>
  )
}
