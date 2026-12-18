export function GarmentPhoto({ kind, bg, w1, w2 }) {
  const stitch = { strokeWidth: 1.3, strokeDasharray: '5 4', fill: 'none', opacity: 0.65 }
  const uid = `g-${kind.replace(/[^a-z]/g, '')}`

  return (
    <svg viewBox="0 0 200 190" className="garment" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-w`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={w1} />
          <stop offset="1" stopColor={w2} />
        </linearGradient>
      </defs>
      <rect width="200" height="190" fill={bg} />
      <ellipse cx="100" cy="174" rx="68" ry="7" fill="#000" opacity="0.12" />
      <Garment kind={kind} stitch={stitch} wash={`url(#${uid}-w)`} />
    </svg>
  )
}

function Garment({ kind, stitch, wash }) {
  const ink = { stroke: '#26241f', strokeWidth: 2.2, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' }
  const thread = { stroke: '#d8d4c8', strokeWidth: 1.2, strokeLinecap: 'round' }

  switch (kind) {
    case 'tee':
      return (
        <g>
          <path d="M62 42 L22 62 L36 96 L56 86 L56 166 L144 166 L144 86 L164 96 L178 62 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M70 47 C80 58 90 63 100 63 C110 63 120 58 130 47 L126 43 C117 52 108 56 100 56 C92 56 83 52 74 43 Z" fill="#cfccc2" />
          <rect x="86" y="84" width="28" height="20" fill="#26241f" opacity="0.9" />
          <text x="100" y="98" textAnchor="middle" fontSize="11" fill="#e8e5dc" fontFamily="monospace">hb</text>
          <path {...stitch} stroke="#8a867b" d="M62 152 L138 152" />
        </g>
      )
    case 'zip':
      return (
        <g>
          <path d="M70 56 C58 34 76 16 100 16 C124 16 142 34 130 56 L138 42 L178 62 L164 96 L144 86 L144 166 L56 166 L56 86 L36 96 L22 62 L62 42 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M80 50 C74 34 86 24 100 24 C114 24 126 34 120 50 C112 58 88 58 80 50 Z" fill="#2b2925" />
          <path d="M100 60 L100 162" {...ink} strokeWidth="1.6" />
          <path {...stitch} stroke="#191713" d="M97 66 L97 158 M103 66 L103 158" />
          <rect x="97" y="104" width="6" height="10" fill="#191713" />
          <rect x="74" y="126" width="52" height="40" fill="#00000022" stroke="#26241f" strokeWidth="1.6" />
          <path {...stitch} stroke="#191713" d="M60 156 L140 156" />
          <path d="M60 70 C58 100 59 130 61 152" stroke="#ffffff22" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'button':
      return (
        <g>
          <path d="M70 56 C58 34 76 16 100 16 C124 16 142 34 130 56 L138 42 L178 62 L164 96 L144 86 L144 166 L56 166 L56 86 L36 96 L22 62 L62 42 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M80 50 C74 34 86 24 100 24 C114 24 126 34 120 50 C112 58 88 58 80 50 Z" fill="#26241f" />
          <rect x="93" y="58" width="14" height="108" fill="#00000026" stroke="#26241f" strokeWidth="1.4" />
          {[72, 96, 120, 144].map((y) => (
            <circle key={y} cx="100" cy={y} r="3.4" fill="#191713" stroke="#4c4a44" strokeWidth="1" />
          ))}
          <rect x="70" y="128" width="60" height="38" fill="#0000001e" stroke="#26241f" strokeWidth="1.6" />
          <path {...stitch} stroke="#191713" d="M60 156 L140 156" />
        </g>
      )
    case 'jacket-cream':
      return (
        <g>
          <path d="M60 46 L24 62 L34 100 L54 92 L54 156 l7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 L146 156 L146 92 L166 100 L176 62 L140 46 C132 58 116 66 100 66 C84 66 68 58 60 46 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M72 42 L98 54 L88 66 L62 52 Z" fill="#c4bba6" stroke="#26241f" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M128 42 L102 54 L112 66 L138 52 Z" fill="#c4bba6" stroke="#26241f" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M100 66 L100 158" {...ink} strokeWidth="1.6" />
          <path {...stitch} stroke="#6e6555" d="M97 72 L97 154 M103 72 L103 154" />
          <rect x="97" y="98" width="6" height="9" fill="#57503f" />
          <path d="M64 92 h28 v16 h-28 Z" fill="#00000018" stroke="#26241f" strokeWidth="1.5" />
          <path d="M64 92 l28 0 5 6 -33 0 Z" fill="#cfc6b0" stroke="#26241f" strokeWidth="1.5" />
          <path d="M108 92 h28 v16 h-28 Z" fill="#00000018" stroke="#26241f" strokeWidth="1.5" />
          <path d="M108 92 l28 0 5 6 -33 0 Z" fill="#cfc6b0" stroke="#26241f" strokeWidth="1.5" />
          <path d="M28 92 q10 -5 18 0 l-3 16 q-10 3 -17 -2 Z" fill="#b3a98f" opacity="0.85" />
          <circle cx="70" cy="120" r="2.4" fill="#57503f" opacity="0.35" />
          <circle cx="132" cy="140" r="3" fill="#57503f" opacity="0.28" />
          <circle cx="86" cy="108" r="1.8" fill="#57503f" opacity="0.3" />
        </g>
      )
    case 'jacket-grey':
      return (
        <g>
          <path d="M60 46 L24 62 L34 100 L54 92 L54 156 l7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 7 3 6-4 L146 156 L146 92 L166 100 L176 62 L140 46 C132 58 116 66 100 66 C84 66 68 58 60 46 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M72 42 L98 54 L88 66 L62 52 Z" fill="#4b4943" stroke="#26241f" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M128 42 L102 54 L112 66 L138 52 Z" fill="#4b4943" stroke="#26241f" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M100 66 L100 158" {...ink} strokeWidth="1.6" />
          <path {...stitch} stroke="#26241f" d="M97 72 L97 154 M103 72 L103 154" />
          <rect x="97" y="98" width="6" height="9" fill="#191713" />
          <path d="M108 92 h26 v16 h-26 Z" fill="#00000022" stroke="#26241f" strokeWidth="1.5" />
          <rect x="116" y="70" width="12" height="10" fill="#8a6b45" stroke="#26241f" strokeWidth="1.2" />
          <path d="M28 92 q10 -5 18 0 l-3 16 q-10 3 -17 -2 Z" fill="#3e3c37" opacity="0.9" />
          <path d="M70 60 q30 8 60 0" stroke="#ffffff18" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'jeans-ripped':
      return (
        <g>
          <path d="M58 26 L142 26 L152 168 l-10 4 -8 -4 -8 4 -8 -4 -6 2 L100 96 L96 170 l-8 4 -8 -4 -8 4 -8 -4 L50 170 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="56" y="26" width="88" height="13" fill="#00000020" stroke="#26241f" strokeWidth="1.4" />
          <path {...stitch} stroke="#5c6a75" d="M62 34 L138 34" />
          <path d="M70 40 q-4 60 -8 120" {...stitch} stroke="#5c6a75" />
          <path d="M132 40 q4 60 8 120" {...stitch} stroke="#5c6a75" />
          <path d="M70 128 q10 -8 22 -2 q-4 12 -18 10 q-8 -2 -4 -8 Z" fill="#e4e1d8" stroke="#26241f" strokeWidth="1.4" />
          <path d="M72 130 l16 -2 M74 134 l14 0 M76 138 l10 -1" {...thread} />
          <path d="M112 148 q12 -6 22 0 q-2 12 -16 10 q-10 -2 -6 -10 Z" fill="#e4e1d8" stroke="#26241f" strokeWidth="1.4" />
          <path d="M114 150 l16 -1 M116 154 l13 1 M118 158 l9 0" {...thread} />
          <path d="M66 60 q20 6 40 2" stroke="#ffffff2c" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M108 84 q18 4 30 -2" stroke="#ffffff22" strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'jeans-dark':
      return (
        <g>
          <path d="M58 26 L142 26 L150 170 L110 170 L100 96 L90 170 L50 170 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="56" y="26" width="88" height="13" fill="#00000026" stroke="#26241f" strokeWidth="1.4" />
          <path {...stitch} stroke="#2c333a" d="M62 34 L138 34" />
          <path d="M72 44 q-4 60 -8 118" {...stitch} stroke="#2c333a" />
          <path d="M130 44 q4 60 8 118" {...stitch} stroke="#2c333a" />
          <path d="M84 120 q9 -6 18 -1 q-3 10 -14 8 q-7 -2 -4 -7 Z" fill="#e4e1d8" stroke="#26241f" strokeWidth="1.3" />
          <path d="M86 122 l13 -1 M88 126 l10 0" {...thread} />
          <path d="M64 70 q22 8 44 3" stroke="#ffffff14" strokeWidth="8" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'pants-grey':
      return (
        <g>
          <path d="M60 26 L140 26 L148 158 l-8 5 -7 -4 -7 4 -7 -4 -6 3 L100 94 L94 166 l-7 4 -7 -4 -7 4 -7 -4 L52 162 Z" fill={wash} stroke="#26241f" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="58" y="26" width="84" height="12" fill="#00000022" stroke="#26241f" strokeWidth="1.4" />
          <path d="M100 96 L100 160" {...ink} strokeWidth="1.4" />
          <path d="M70 44 q-3 58 -6 112" {...stitch} stroke="#33312c" />
          <path d="M132 44 q3 58 6 112" {...stitch} stroke="#33312c" />
          <path d="M56 156 l6 4 6 -5 6 5 6 -5 6 5" {...thread} />
          <path d="M118 158 l6 4 6 -5 6 5 6 -5 6 5" {...thread} />
          <path d="M64 120 q8 -10 6 -22" stroke="#00000030" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}
