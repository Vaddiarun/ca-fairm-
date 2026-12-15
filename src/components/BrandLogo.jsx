import { LOGO_W, LOGO_H, MARK_H, LOGO_COLORS, logoPieces } from '../data/logoPieces'

// The JSK logo as vector shapes.
// variant: 'full' (with "Integrated Consulting") or 'mark' (JSK + signal only)
// light: white letters for dark backgrounds
export default function BrandLogo({ variant = 'full', light = false, className = '', title }) {
  const pieces = variant === 'mark' ? logoPieces.filter((p) => p.g !== 'tagline') : logoPieces
  const h = variant === 'mark' ? MARK_H : LOGO_H
  const fill = { navy: light ? '#ffffff' : LOGO_COLORS.navy, gold: light ? '#d9a63a' : LOGO_COLORS.gold }
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${h}`} className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {pieces.map((p, i) => <path key={i} d={p.d} fill={fill[p.c]} fillRule="evenodd" />)}
    </svg>
  )
}
