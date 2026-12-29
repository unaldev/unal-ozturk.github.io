import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { shortcuts } from '../content.js'
import { Icon } from './Doodles.jsx'
import { bg } from './ui.jsx'
import { useSmooth } from './smooth.js'
import { useMedia } from './useMedia.js'

const TILT = 6 // degrees, while the cards are stacked
const SCROLL = 196 // px of scrolling from the pile to fully spread, on wide screens. On phones: the height of one card and a gap

/**
 * The three cards start as one fanned pile and spread out while you scroll.
 * On wide screens they move sideways, and a soft spring follows the page.
 * On phones they move up and down, the same way as the page. JavaScript is always a moment behind the finger there,
 * which makes them shake, so the browser moves them by itself (.unfold in index.css). Browsers that cannot do that yet
 * play the movement once instead, as soon as you start to scroll.
 */
export default function Shortcuts() {
  const ref = useRef(null)
  const start = useRef(0)
  const step = useMotionValue(0) // distance between two neighbouring cards, in px
  const [ready, setReady] = useState(false) // until the cards are measured, CSS holds them in the pile (.fanned in index.css)
  const [open, setOpen] = useState(false) // has the pile started to open? Used in index.css, for phones without scroll animations
  const row = useMedia('(min-width: 700px)')
  // Turning a phone upright starts with fresh cards. The old ones still carry the places the spring gave them.
  const [round, setRound] = useState(0)
  useLayoutEffect(() => () => { if (row) setRound((r) => r + 1) }, [row])
  const wide = useMedia('(min-width: 1000px)')
  const calm = useMedia('(prefers-reduced-motion: reduce)')
  const { scrollY } = useScroll()
  const gap = wide ? 40 : row ? 20 : 12
  const distance = useRef(SCROLL)

  // Begin as soon as the pile is in view: right away on tall screens, a little later on short ones.
  useLayoutEffect(() => {
    const measure = () => {
      const box = ref.current
      // clientHeight, unlike innerHeight, stays the same when a phone hides its address bar.
      start.current = Math.max(0, box.getBoundingClientRect().top + window.scrollY - document.documentElement.clientHeight * 0.93)
      box.style.setProperty('--from', `${start.current}px`)
      const down = box.firstElementChild.offsetHeight + gap
      box.style.setProperty('--down', `${down}px`)
      distance.current = row ? SCROLL : down
      step.set(box.firstElementChild.offsetWidth + gap)
      setOpen(window.scrollY > start.current + 30)
    }
    measure()
    // Take over from the CSS two frames later, when the measured places have reached the cards, so nothing jumps.
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setReady(true)) })
    const watch = new ResizeObserver(measure)
    watch.observe(document.body)
    window.addEventListener('resize', measure)
    return () => { cancelAnimationFrame(frame); watch.disconnect(); window.removeEventListener('resize', measure) }
  }, [row, gap, step])

  useMotionValueEvent(scrollY, 'change', (y) => setOpen(y > start.current + 30))

  // 1 = stacked, 0 = fully spread
  const target = useTransform(scrollY, (y) => 1 - Math.min(1, Math.max(0, (y - start.current) / distance.current)))
  const moving = useSmooth(target)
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
    const spread = Math.max(start.current + distance.current, middle)
    requestAnimationFrame(() => window.scrollTo({ top: spread }))
  }

  return (
    <div ref={ref} onFocus={showOnFocus} className={`trio mx-auto grid max-w-[1100px] auto-rows-fr gap-3 min-[700px]:grid-cols-3 min-[700px]:gap-5 min-[1000px]:gap-10 ${row && ready ? '' : 'fanned unfold'} ${open ? 'open' : ''}`}>
      {shortcuts.map((card, i) => <Card key={`${card.title} ${round}`} card={card} index={i} pile={pile} step={step} spring={row && ready} />)}
    </div>
  )
}

/** A slim row on phones, a tall card on wider screens. */
function Card({ card, index, pile, step, spring }) {
  const side = index - 1 // -1 left, 0 middle, 1 right
  const x = useTransform([pile, step], ([p, s]) => -side * p * s)
  const rotate = useTransform(pile, (p) => side * p * TILT)
  return (
    <motion.div style={spring ? { x, rotate, willChange: 'transform' } : undefined} className="flex">
      <div className="half flex w-full">
        <div className="card card-turning rim grid w-full grid-cols-[52px_1fr_auto] items-center gap-x-3 bg-white px-3.5 py-3 min-[700px]:flex min-[700px]:min-h-[320px] min-[700px]:flex-col min-[700px]:justify-center min-[700px]:gap-0 min-[700px]:px-5 min-[700px]:py-9 min-[700px]:text-center min-[1000px]:min-h-[340px] min-[1000px]:px-9">
          <span className="max-[700px]:[&>svg]:w-full"><Icon name={card.icon} /></span>
          <div>
            <h2 className="h3 max-[700px]:text-[19px] min-[700px]:mt-6">{card.title}</h2>
            <p className="body max-w-[270px] max-[999px]:text-[16px] max-[700px]:text-[14.5px] max-[700px]:leading-[1.35] min-[700px]:mt-2">{card.text}</p>
          </div>
          <a href={card.href} aria-label={card.title} className={`grid h-10 w-[52px] shrink-0 place-items-center rounded-full border-[1.5px] border-ink deepen min-[700px]:mt-7 ${bg[card.color]}`}>
            <ArrowRight size={20} strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}
