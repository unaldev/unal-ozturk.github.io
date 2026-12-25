import { motion } from 'motion/react'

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

export function RollText({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export const external = (href) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})

export function Button({ href, children }) {
  return (
    <a className="btn" href={href} {...external(href)}>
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
