import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { shortcuts } from '../content.js'
import { Icon } from './Doodles.jsx'
import { bg } from './ui.jsx'
import { frameTime, useSmooth } from './smooth.js'
import { useMedia } from './useMedia.js'

const TILT = 6 // degrees, while the cards are stacked

/**
 * The three cards start as one fanned pile and spread out while you scroll:
 * side by side on wide screens, one below the other on phones.
 */
export default function Shortcuts() {
  const ref = useRef(null)
  const start = useRef(0)
  const step = useMotionValue(0) // distance between two neighbouring cards, in px
  const [ready, setReady] = useState(false) // until the cards are measured, CSS holds them in the pile (.fanned in index.css)
  const row = useMedia('(min-width: 700px)')
  const wide = useMedia('(min-width: 1000px)')
  const calm = useMedia('(prefers-reduced-motion: reduce)')
  const { scrollY } = useScroll()
  const gap = wide ? 40 : 20
  const distance = row ? 196 : 340

  // Begin as soon as the pile is in view: right away on tall screens, a little later on short ones.
  useLayoutEffect(() => {
    const measure = () => {
      const top = ref.current.getBoundingClientRect().top + window.scrollY
      start.current = Math.max(0, top - window.innerHeight * 0.93)
      const first = ref.current.firstElementChild
      step.set((row ? first.offsetWidth : first.offsetHeight) + gap)
    }
    measure()
    // Take over from the CSS two frames later, when the measured places have reached the cards, so nothing jumps.
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setReady(true)) })
    const watch = new ResizeObserver(measure)
    watch.observe(document.body)
    window.addEventListener('resize', measure)
    return () => { cancelAnimationFrame(frame); watch.disconnect(); window.removeEventListener('resize', measure) }
  }, [row, gap, step])

  // 1 = stacked, 0 = fully spread
  const target = useTransform(scrollY, (y) => 1 - Math.min(1, Math.max(0, (y - start.current) / distance)))
  const moving = useSmooth(target, frameTime)
  const still = useMotionValue(0)
  const pile = calm ? still : moving

  // In the pile the top card covers the arrows of the other two. When an arrow gets keyboard focus,
  // go to where the cards are spread out and that arrow is in the middle of the screen.
  const showOnFocus = (e) => {
    if (calm || !e.target.matches(':focus-visible')) return
    let top = 0
    for (let el = e.target; el; el = el.offsetParent) top += el.offsetTop
    const middle = top + e.target.offsetHeight / 2 - window.innerHeight / 2
    // One frame later: Safari brings the arrow into view by itself after this, and that would undo the move.
    const spread = Math.max(start.current + distance, middle)
    requestAnimationFrame(() => window.scrollTo({ top: spread }))
  }

  return (
    <div ref={ref} onFocus={showOnFocus} className={`mx-auto grid max-w-[1100px] gap-5 min-[700px]:grid-cols-3 min-[1000px]:gap-10 ${ready ? '' : 'fanned'}`}>
      {shortcuts.map((card, i) => <Card key={card.title} card={card} index={i} pile={pile} step={step} row={row} ready={ready} />)}
    </div>
  )
}

function Card({ card, index, pile, step, row, ready }) {
  const side = index - 1 // -1 left, 0 middle, 1 right
  const x = useTransform([pile, step], ([p, s]) => (row ? -side * p * s : 0))
  const y = useTransform([pile, step], ([p, s]) => (row ? 0 : -index * p * s))
  const rotate = useTransform(pile, (p) => side * p * TILT)
  return (
    <motion.div style={ready ? { x, y, rotate, willChange: 'transform' } : undefined} className="card card-turning relative flex min-h-[320px] flex-col items-center justify-center bg-white px-5 py-9 text-center min-[1000px]:min-h-[340px] min-[1000px]:px-9">
      <Icon name={card.icon} />
      <h2 className="h3 mt-6">{card.title}</h2>
      <p className="body mt-2 max-w-[270px] max-[999px]:text-[16px]">{card.text}</p>
      <a href={card.href} aria-label={card.title} className={`mt-7 grid h-10 w-[52px] shrink-0 place-items-center rounded-full border-[1.5px] border-ink deepen ${bg[card.color]}`}>
        <ArrowRight size={20} strokeWidth={1.6} />
      </a>
    </motion.div>
  )
}
