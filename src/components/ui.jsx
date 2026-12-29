import { motion } from 'motion/react'
import { useMedia } from './useMedia.js'

export const bg = {
  lilac: 'bg-lilac', sky: 'bg-sky', pink: 'bg-pink', mint: 'bg-mint', peach: 'bg-peach', butter: 'bg-butter', lime: 'bg-lime',
}
export const fill = {
  lilac: 'text-lilac', sky: 'text-sky', pink: 'text-pink', mint: 'text-mint', peach: 'text-peach', butter: 'text-butter', lime: 'text-lime',
}

/** Turns **bold** markers from content.js into <strong>. */
export function Rich({ children }) {
  return children.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

/** Fades content in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, y = 28, className, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** One pill in a row of pills: each grows in just after the one before, then tilts on hover (left, right, left…). */
export function Pill({ index, className, children }) {
  const delay = usePillDelay(index)
  return (
    <motion.li
      className="tilt"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 64, damping: 13.8, delay }}
    >
      <div className={`flex items-center rounded-full border-[1.5px] border-ink bg-white ${className}`}>{children}</div>
    </motion.li>
  )
}

/** Seconds a pill waits for the ones before it. On phones they come into view a few at a time, so the wait starts over every three. */
export function usePillDelay(index) {
  const row = useMedia('(min-width: 700px)')
  return (row ? index : index % 3) * 0.15
}

export function RollText({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export const external = (href) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})

export function Button({ href, label, icon, children }) {
  return (
    <a className="btn gap-2.5" href={href} aria-label={label} {...external(href)}>
      {icon}
      <RollText>{children}</RollText>
    </a>
  )
}

export function SectionHead({ title, text }) {
  return (
    <Reveal className="mx-auto max-w-[800px] text-center">
      <h2 className="h2">{title}</h2>
      <p className="lead mt-4"><Rich>{text}</Rich></p>
    </Reveal>
  )
}
