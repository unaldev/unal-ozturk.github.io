import { useId } from 'react'

// Small line drawings, made for this site.
const line = { fill: 'none', stroke: '#1c1c1c', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const Svg = ({ size = 48, box = '0 0 48 48', className, children }) => (
  <svg width={size} viewBox={box} className={className} aria-hidden="true" {...line}>{children}</svg>
)

/** The greeting's exclamation mark: a leaning stem over an upright dot, sized to the letters beside it. */
export const Bang = () => (
  <>
    <svg viewBox="0 0 180 694" fill="currentColor" aria-hidden="true" className="ml-[0.09em] inline-block h-[0.694em] w-[0.18em] align-baseline"><path d="M71 0h109l-74 507H12ZM0 583h126v111H0Z" /></svg>
    <span className="sr-only">!</span>
  </>
)

export const Spark = ({ size = 22, color = '#ffe5a3', className }) => (
  <Svg size={size} box="0 0 24 24" className={className}>
    <path d="M12 2c1 6 3.800 9 10 10-6.200 1-9 4-10 10-1-6-3.800-9-10-10 6.200-1 9-4 10-10Z" fill={color} />
  </Svg>
)

export const Whoosh = ({ size = 26, className }) => (
  <Svg size={size} box="0 0 26 26" className={className}><path d="M5 4c1 5 0 9-3 13M13 5c1 6-1 11-5 16M21 8c0 6-3 11-7 15" /></Svg>
)

/** Three rays fanning out from a corner. */
export const Rays = ({ size = 32, className }) => (
  <Svg size={size} box="0 0 32 30" className={className}><path d="M4 12.500c1.500-4 3.500-7 6.500-9.500M9.500 18.500c8-2 14.500-6.500 20-13.500M12 26.500c5.500 1 10.500.7 16-.8" /></Svg>
)

export const SpeechBubbles = ({ size = 92, className }) => (
  <Svg size={size} box="0 0 92 84" className={className}>
    <path d="M12 6h34a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H26l-10 9v-9h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8Z" fill="#fff" />
    <path d="m18 31 7-17 7 17M20.500 25h9M44 21v10M44 26a5 5 0 1 0-10 0 5 5 0 0 0 10 0Z" />
    <path d="M46 34h32a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-3v9l-10-9H46a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8Z" fill="#dbf5f0" />
    <path d="m55 45-6 6 6 6M69 45l6 6-6 6M64 43l-4 16" />
  </Svg>
)

const icons = {
  work: (
    <Svg size={84} box="0 0 84 64">
      <rect x="6" y="6" width="60" height="46" rx="4" fill="#fff" /><path d="M6 17h60" /><path d="M6 10a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v7H6Z" fill="#e1f2ff" />
      <path d="M12 11.500h.1M17 11.500h.1M22 11.500h.1M14 26h16M14 32h11M14 38h14" />
      <circle cx="60" cy="43" r="16" fill="#fff" /><path d="m56 37-6 6 6 6M64 37l6 6-6 6" />
    </Svg>
  ),
  about: (
    <Svg size={84} box="0 0 84 64">
      <path d="M42 14c-7-6-18-7-30-6v42c12-1 23 0 30 6 7-6 18-7 30-6V8c-12-1-23 0-30 6Z" fill="#fff" /><path d="M42 14v42" />
      <path d="m20 32 5-13 5 13M21.500 28h7" /><path d="M19 39h14M51 39h14" /><path d="m55 20-5 5 5 5M62 20l5 5-5 5" />
      <path d="M60 4v12l4-3 4 3V4Z" fill="#ffe5a3" />
    </Svg>
  ),
  contact: (
    <Svg size={84} box="0 0 84 64">
      <path d="M72 6 10 28l19 8Z" fill="#fff" /><path d="M72 6 29 36l3 20 10-14Z" fill="#dbf5f0" /><path d="M72 6 42 42l16 9Z" fill="#fff" />
      <path d="M22 48c-4 3-8 5-14 5M20 40c-3 2-6 3-10 3" />
    </Svg>
  ),
  read: (<Svg size={42}><rect x="7" y="5" width="26" height="34" rx="3" fill="#fbeaea" /><path d="M13 13h14M13 19h14M13 25h7" /><circle cx="29" cy="30" r="8" fill="#fff" /><path d="m35 36 7 7" /></Svg>),
  structure: (<Svg size={42}><rect x="16" y="5" width="16" height="11" rx="2.500" fill="#dbf5f0" /><rect x="4" y="31" width="13" height="11" rx="2.500" /><rect x="31" y="31" width="13" height="11" rx="2.500" /><path d="M24 16v8M10.500 31v-7h27v7" /></Svg>),
  build: (<Svg size={42}><rect x="5" y="25" width="17" height="17" rx="2.500" fill="#ffe3fa" /><rect x="26" y="25" width="17" height="17" rx="2.500" /><rect x="15.500" y="5" width="17" height="17" rx="2.500" /><path d="m22 11-3 2.700 3 2.600M26 11l3 2.700-3 2.600" /></Svg>),
  explain: (<Svg size={42}><path d="M9 7h30a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-9 8v-8H9a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z" fill="#e1f2ff" /><path d="m16 20 5.500 5.500L33 14" /></Svg>),
}
export const Icon = ({ name }) => icons[name]

export const Chat = ({ size = 82, className }) => (
  <svg width={size} viewBox="0 0 82 64" className={className} aria-hidden="true">
    <path d="M14 2h54a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H26L12 62l3-16h-1A12 12 0 0 1 2 34V14A12 12 0 0 1 14 2Z" fill="#fff" />
    {[24, 41, 58].map((x, i) => <circle key={x} cx={x} cy="24" r="4.500" fill={['#e1f2ff', '#ffe5a3', '#ffe3fa'][i]} stroke="#1c1c1c" strokeWidth="1.500" />)}
  </svg>
)

export const Tape = ({ className }) => (
  <svg viewBox="0 0 250 64" className={className} aria-hidden="true">
    <path d="M16 12C80 0 170 2 246 20l-10 9 8 8-9 7 3 12C170 62 90 56 8 60l8-10-10-7 9-9-12-6Z" fill="#e1f2ff" stroke="#1c1c1c" strokeWidth="1.500" strokeLinejoin="round" />
    <g fill="none" stroke="#1c1c1c" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round">
      <path d="m44 22-6 6 6 6M84 38l6 6-6 6M122 18l-6 6 6 6M160 36l6 6-6 6M204 26l-6 6 6 6M60 46l4-12M104 38l4-12M142 50l4-12M184 34l4-12M218 50l4-12" />
    </g>
  </svg>
)

export const CurlyArrow = ({ className }) => (
  <svg width="54" viewBox="0 0 54 44" className={className} fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M50 40C48 20 32 9 6 11M16 3 5 11l12 9" />
  </svg>
)

export function RoundBadge({ text, href, color = '#e1f2ff', className = '', ...rest }) {
  const id = useId()
  return (
    <a href={href} className={`block size-[128px] ${className}`} {...rest}>
      <span className="relative block size-full rounded-full border-[1.5px] border-ink" style={{ background: color }}>
        {/* The ring of text is its own layer, so turning it costs nothing while scrolling. */}
        <svg viewBox="0 0 128 128" className="spin absolute inset-[-1.5px] size-[128px]" aria-hidden="true">
          <path id={id} d="M18 64a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
          <text fontSize="12.500" fontWeight="600" fill="#1c1c1c"><textPath href={`#${id}`} textLength="284">{text}</textPath></text>
        </svg>
        <svg viewBox="0 0 128 128" className="absolute inset-[-1.5px] size-[128px]" aria-hidden="true">
          <g fill="#fff" stroke="#1c1c1c" strokeWidth="1.600" strokeLinejoin="round"><rect x="50" y="54" width="28" height="20" rx="3" /><path d="m51 56 13 10 13-10" fill="none" /></g>
        </svg>
      </span>
    </a>
  )
}
