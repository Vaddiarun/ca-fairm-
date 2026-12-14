// Illustrations used by the Vision carousel when a slide has no photo.
/* Large panel: a growth path with milestone checks, rising to a flag */
export function GrowthArt() {
  const pts = [[70, 330], [170, 270], [270, 300], [380, 190]]
  return (
    <svg viewBox="0 0 480 520" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="vg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1233" />
          <stop offset=".6" stopColor="#101c5c" />
          <stop offset="1" stopColor="#1d2bd8" />
        </linearGradient>
        <radialGradient id="vg-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#8fb2ff" stopOpacity=".9" />
          <stop offset="1" stopColor="#8fb2ff" stopOpacity="0" />
        </radialGradient>
        <pattern id="vg-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity=".06" />
        </pattern>
      </defs>
      <rect width="480" height="520" fill="url(#vg-bg)" />
      <rect width="480" height="520" fill="url(#vg-grid)" />
      {/* faint code lines, top-left */}
      <g fill="#ffffff" fillOpacity=".12">
        <rect x="40" y="52" width="120" height="6" rx="3" /><rect x="56" y="68" width="160" height="6" rx="3" />
        <rect x="56" y="84" width="96" height="6" rx="3" /><rect x="40" y="100" width="60" height="6" rx="3" />
      </g>
      {/* bars in the background */}
      <g fill="#ffffff" fillOpacity=".07">
        <rect x="60" y="400" width="34" height="80" rx="4" /><rect x="110" y="370" width="34" height="110" rx="4" />
        <rect x="160" y="390" width="34" height="90" rx="4" /><rect x="210" y="340" width="34" height="140" rx="4" />
        <rect x="260" y="350" width="34" height="130" rx="4" /><rect x="310" y="300" width="34" height="180" rx="4" />
        <rect x="360" y="260" width="34" height="220" rx="4" />
      </g>
      {/* growth path */}
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M380 190 L430 136" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <path d="M408 132 L434 132 L434 158" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(0, 3).map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="22" fill="url(#vg-glow)" />
          <circle cx={x} cy={y - 44} r="20" fill="none" stroke="#ffffff" strokeWidth="3" />
          <path d={`M${x - 8} ${y - 44} l6 6 l11 -13`} fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={x} cy={y} r="7" fill="#ffffff" />
        </g>
      ))}
      {/* peak + flag */}
      <circle cx="380" cy="190" r="46" fill="url(#vg-glow)" />
      <path d="M345 182 L372 140 L384 156 L392 146 L415 182 Z" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M372 140 V104" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <path d="M372 104 H396 L389 113 L396 122 H372" fill="#ffffff" />
      <circle cx="380" cy="190" r="8" fill="#ffffff" />
    </svg>
  )
}

/* Small card: a laptop shipping a release */
export function ShipArt() {
  return (
    <svg viewBox="0 0 320 260" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="260" fill="#eef1ff" />
      <circle cx="270" cy="40" r="70" fill="#dfe5ff" />
      {/* laptop */}
      <rect x="62" y="56" width="196" height="128" rx="10" fill="#14110f" />
      <rect x="72" y="66" width="176" height="108" rx="4" fill="#0d0e18" />
      <g>
        <rect x="82" y="78" width="46" height="5" rx="2.5" fill="#8f98ff" /><rect x="132" y="78" width="30" height="5" rx="2.5" fill="#4ade80" />
        <rect x="92" y="90" width="70" height="5" rx="2.5" fill="#cbd2ff" fillOpacity=".7" />
        <rect x="92" y="102" width="52" height="5" rx="2.5" fill="#7fd7ff" /><rect x="148" y="102" width="24" height="5" rx="2.5" fill="#cbd2ff" fillOpacity=".7" />
        <rect x="82" y="114" width="36" height="5" rx="2.5" fill="#8f98ff" />
      </g>
      {/* mini chart on screen */}
      <g fill="#1d2bd8">
        <rect x="190" y="140" width="10" height="22" rx="2" /><rect x="204" y="128" width="10" height="34" rx="2" />
        <rect x="218" y="134" width="10" height="28" rx="2" /><rect x="232" y="112" width="10" height="50" rx="2" fill="#4f6bff" />
      </g>
      <path d="M40 184 H280 L268 198 H52 Z" fill="#c9ced8" />
      {/* deployed pill */}
      <g transform="translate(150 206)">
        <rect width="128" height="34" rx="17" fill="#ffffff" stroke="#e3e5ea" />
        <circle cx="20" cy="17" r="9" fill="#16a34a" />
        <path d="M15.5 17 l3 3 l6 -6.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="36" y="22" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#14110f">Deployed</text>
      </g>
    </svg>
  )
}

/* AI slide: a neural network with chat bubbles */
export function AiArt() {
  const L = [[90, [130, 230, 330, 430]], [240, [100, 190, 280, 370, 460]], [390, [180, 290, 400]]]
  const nodes = L.flatMap(([x, ys]) => ys.map((y) => [x, y]))
  const links = []
  for (let i = 0; i < L.length - 1; i++) L[i][1].forEach((y1) => L[i + 1][1].forEach((y2) => links.push([L[i][0], y1, L[i + 1][0], y2])))
  return (
    <svg viewBox="0 0 480 520" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="ai-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0b1233" /><stop offset=".55" stopColor="#1a1f6b" /><stop offset="1" stopColor="#4b2bd8" /></linearGradient>
        <radialGradient id="ai-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#a5b4ff" stopOpacity=".9" /><stop offset="1" stopColor="#a5b4ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="480" height="520" fill="url(#ai-bg)" />
      {links.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeOpacity=".16" strokeWidth="1.5" />)}
      <path d="M90 230 L240 190 L390 290" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      {nodes.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="22" fill="url(#ai-glow)" opacity=".5" /><circle cx={x} cy={y} r="8" fill="#ffffff" /></g>)}
      <circle cx="390" cy="290" r="40" fill="url(#ai-glow)" />
      <g transform="translate(250 54)">
        <rect width="196" height="52" rx="14" fill="#ffffff" />
        <rect x="16" y="15" width="120" height="7" rx="3.5" fill="#1d2bd8" /><rect x="16" y="29" width="86" height="7" rx="3.5" fill="#c7ccef" />
      </g>
      <g transform="translate(40 446)">
        <rect width="230" height="46" rx="14" fill="#ffffff" fillOpacity=".14" stroke="#ffffff" strokeOpacity=".3" />
        <circle cx="24" cy="23" r="8" fill="#4ade80" />
        <rect x="42" y="19" width="150" height="8" rx="4" fill="#ffffff" fillOpacity=".8" />
      </g>
    </svg>
  )
}

/* AI slide card: a chat answered by an agent */
export function ChatArt() {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" fill="#eef1ff" />
      <rect x="20" y="20" width="280" height="200" rx="14" fill="#ffffff" stroke="#e3e5ea" />
      <circle cx="44" cy="44" r="12" fill="#16a34a" /><rect x="64" y="38" width="90" height="7" rx="3.5" fill="#14110f" /><rect x="64" y="50" width="60" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="140" y="72" width="140" height="30" rx="12" fill="#1d2bd8" /><rect x="152" y="84" width="100" height="6" rx="3" fill="#ffffff" />
      <rect x="36" y="112" width="170" height="44" rx="12" fill="#f3f4f7" /><rect x="48" y="124" width="130" height="6" rx="3" fill="#14110f" fillOpacity=".7" /><rect x="48" y="138" width="96" height="6" rx="3" fill="#14110f" fillOpacity=".4" />
      <g transform="translate(36 170)"><rect width="150" height="30" rx="15" fill="#ecfdf3" /><circle cx="16" cy="15" r="7" fill="#16a34a" /><path d="M12.5 15 l2.5 2.5 l4.5 -5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><text x="30" y="20" fontFamily="Inter, Arial, sans-serif" fontSize="12" fontWeight="600" fill="#166534">Booking confirmed</text></g>
    </svg>
  )
}

/* Scale slide: cloud connected to devices and systems */
export function CloudArt() {
  const ends = [[80, 400, 'phone'], [200, 440, 'chip'], [320, 430, 'server'], [420, 380, 'factory']]
  return (
    <svg viewBox="0 0 480 520" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cl-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#06183a" /><stop offset=".6" stopColor="#0b3a6e" /><stop offset="1" stopColor="#0891b2" /></linearGradient>
        <radialGradient id="cl-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#7dd3fc" stopOpacity=".8" /><stop offset="1" stopColor="#7dd3fc" stopOpacity="0" /></radialGradient>
        <pattern id="cl-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity=".06" /></pattern>
      </defs>
      <rect width="480" height="520" fill="url(#cl-bg)" /><rect width="480" height="520" fill="url(#cl-grid)" />
      <circle cx="240" cy="190" r="120" fill="url(#cl-glow)" opacity=".6" />
      <path d="M150 230 a50 50 0 0 1 20 -96 a70 70 0 0 1 132 -10 a56 56 0 0 1 28 106 Z" fill="#ffffff" />
      <g fill="#0b3a6e"><rect x="196" y="172" width="88" height="8" rx="4" /><rect x="210" y="190" width="60" height="8" rx="4" fillOpacity=".5" /></g>
      {ends.map(([x, y]) => <path key={x} d={`M240 232 C240 300 ${x} 300 ${x} ${y - 30}`} fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="2.5" strokeDasharray="6 6" />)}
      {ends.map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="30" fill="url(#cl-glow)" /><rect x={x - 22} y={y - 22} width="44" height="44" rx="12" fill="#ffffff" /></g>)}
      <rect x="72" y="386" width="16" height="26" rx="3" fill="none" stroke="#0b3a6e" strokeWidth="2.5" />
      <rect x="190" y="430" width="20" height="20" rx="3" fill="#0b3a6e" /><path d="M186 434h-4M186 440h-4M186 446h-4M214 434h4M214 440h4M214 446h4" stroke="#0b3a6e" strokeWidth="2" />
      <g fill="#0b3a6e"><rect x="308" y="418" width="24" height="7" rx="2" /><rect x="308" y="428" width="24" height="7" rx="2" /><rect x="308" y="438" width="24" height="7" rx="2" fillOpacity=".6" /></g>
      <path d="M406 392 v-16 l8 6 v-6 l8 6 v-6 l8 6 v10 z" fill="#0b3a6e" />
    </svg>
  )
}

/* Scale slide card: uptime and monitoring */
export function MonitorArt() {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" fill="#ecfeff" />
      <rect x="20" y="20" width="280" height="200" rx="14" fill="#ffffff" stroke="#e3e5ea" />
      <text x="38" y="50" fontFamily="Inter, Arial, sans-serif" fontSize="12" fill="#64748b">Uptime, last 30 days</text>
      <text x="38" y="80" fontFamily="Inter, Arial, sans-serif" fontSize="26" fontWeight="700" fill="#14110f">99.9%</text>
      <g>{Array.from({ length: 30 }, (_, i) => <rect key={i} x={38 + i * 8} y="100" width="5" height="28" rx="1.5" fill={i === 17 ? '#f59e0b' : '#22c55e'} />)}</g>
      <path d="M38 190 L80 172 L120 180 L160 156 L200 166 L240 140 L282 148" fill="none" stroke="#0891b2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="38" y="208" fontFamily="Inter, Arial, sans-serif" fontSize="11" fill="#94a3b8">Response time</text>
    </svg>
  )
}
