// Small abstract diagrams for the capability cards. Stroke-based and geometric
// so they sit quietly next to the dithered art rather than competing with it.
const INK = '#101010'
const ORANGE = '#ff4500'
const BLUE = '#0047ff'

const shapes = {
  route: (
    <>
      <path d="M70 48h-30M70 48h30M70 48v-24M70 48v24" stroke={INK} opacity=".35" />
      <circle cx="70" cy="48" r="9" fill={ORANGE} />
      <circle cx="34" cy="48" r="5" stroke={INK} />
      <circle cx="106" cy="48" r="5" stroke={INK} />
      <circle cx="70" cy="18" r="5" stroke={INK} />
      <circle cx="70" cy="78" r="5" stroke={INK} />
    </>
  ),
  gate: (
    <>
      <path d="M70 12v72" stroke={INK} strokeDasharray="4 4" opacity=".5" />
      <path d="M28 30h28M28 66h28" stroke={INK} opacity=".5" />
      <path d="M84 30h28" stroke={BLUE} />
      <path d="M56 30l6-4v8z" fill={BLUE} />
      <path d="M52 62l10 8M62 62l-10 8" stroke={ORANGE} />
      <rect x="64" y="38" width="12" height="20" rx="2" fill={INK} />
    </>
  ),
  shield: (
    <>
      <path d="M70 16l22 8v22c0 16-10 26-22 32-12-6-22-16-22-32V24z" stroke={INK} />
      <path d="M60 48l8 8 14-16" stroke={ORANGE} strokeWidth="2.5" />
      <path d="M70 6v6M70 84v6M34 48h-6M112 48h-6" stroke={BLUE} opacity=".55" />
    </>
  ),
  identity: (
    <>
      <rect x="34" y="22" width="72" height="52" rx="4" stroke={INK} />
      <circle cx="56" cy="42" r="8" stroke={ORANGE} />
      <path d="M44 62c3-7 21-7 24 0" stroke={ORANGE} />
      <path d="M78 40h18M78 50h18M78 60h10" stroke={INK} opacity=".35" />
    </>
  ),
  leak: (
    <>
      <path d="M40 24h60v34a16 16 0 01-16 16H56a16 16 0 01-16-16z" stroke={INK} />
      <circle cx="70" cy="46" r="6" fill={BLUE} />
      <path d="M70 78v10" stroke={ORANGE} strokeDasharray="3 4" />
      <path d="M56 84h28" stroke={ORANGE} strokeWidth="2.5" />
    </>
  ),
  ledger: (
    <>
      <rect x="36" y="18" width="68" height="60" rx="4" stroke={INK} />
      <path d="M48 34h32M48 46h44M48 58h24" stroke={INK} opacity=".35" />
      <circle cx="94" cy="60" r="10" fill="#fff" stroke={ORANGE} />
      <path d="M89 60l4 4 7-8" stroke={ORANGE} strokeWidth="2.5" />
    </>
  ),
  compliance: (
    <>
      <path d="M44 14h40l14 14v50a4 4 0 01-4 4H44a4 4 0 01-4-4V18a4 4 0 014-4z" stroke={INK} />
      <path d="M84 14v14h14" stroke={INK} />
      <path d="M52 44h30M52 56h30" stroke={INK} opacity=".35" />
      <circle cx="86" cy="66" r="12" stroke={BLUE} strokeWidth="2.5" />
      <path d="M80 66l5 5 8-10" stroke={BLUE} strokeWidth="2.5" />
    </>
  ),
  discover: (
    <>
      <circle cx="70" cy="48" r="34" stroke={INK} opacity=".25" />
      <circle cx="70" cy="48" r="22" stroke={INK} opacity=".35" />
      <circle cx="70" cy="48" r="10" stroke={INK} opacity=".5" />
      <path d="M70 48L96 26" stroke={BLUE} strokeWidth="2" />
      <circle cx="92" cy="66" r="5" fill={ORANGE} />
      <circle cx="46" cy="34" r="3" fill={INK} opacity=".4" />
    </>
  ),
}

export default function Glyph({ name }) {
  return (
    <svg
      viewBox="0 0 140 96"
      className="w-[150px] h-[102px]"
      fill="none"
      stroke="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  )
}
