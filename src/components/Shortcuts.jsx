import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { shortcuts } from '../content.js'
import { Icon } from './Doodles.jsx'
import { bg } from './ui.jsx'

const SCROLL = 196 // px of scrolling from the pile to fully spread, on wide screens

/**
 * The three cards start as one fanned pile. On wide screens they spread sideways while you scroll.
 * On phones they are slim rows, and the pile deals itself out once, as soon as you can see it.
 * The movement is in index.css (.trio). JavaScript only says where and when it starts.
 */
export default function Shortcuts() {
  const ref = useRef(null)
  const start = useRef(0)
  const [open, setOpen] = useState(false)

  // Wide screens: begin as soon as the pile is in view. Right away on tall screens, a little later on short ones.
  useLayoutEffect(() => {
    const measure = () => {
      const box = ref.current
      start.current = Math.max(0, box.getBoundingClientRect().top + window.scrollY - document.documentElement.clientHeight * 0.93)
      box.style.setProperty('--from', `${start.current}px`)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(document.body)
    window.addEventListener('resize', measure)
    return () => { watch.disconnect(); window.removeEventListener('resize', measure) }
  }, [])

  // Phones, and browsers that cannot tie a movement to scrolling yet: play it once.
  useEffect(() => {
    const seen = new IntersectionObserver(([box]) => { if (box.isIntersecting) { setOpen(true); seen.disconnect() } }, { threshold: 0.3 })
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [])

  // On wide screens the top card of the pile covers the arrows of the other two. When an arrow gets keyboard focus,
  // go to where the cards are spread out and that arrow is in the middle of the screen.
  const showOnFocus = (e) => {
    if (!e.target.matches(':focus-visible') || !window.matchMedia('(min-width: 700px) and (prefers-reduced-motion: no-preference)').matches) return
    const arrow = e.target.getBoundingClientRect()
    const middle = arrow.top + arrow.height / 2 + window.scrollY - window.innerHeight / 2
    // One frame later: Safari brings the arrow into view by itself after this, and that would undo the move.
    requestAnimationFrame(() => window.scrollTo({ top: Math.max(start.current + SCROLL, middle) }))
  }

  return (
    <div ref={ref} onFocus={showOnFocus} style={{ '--dist': `${SCROLL}px` }} className={`trio mx-auto grid max-w-[1100px] auto-rows-fr min-[700px]:grid-cols-3 ${open ? 'open' : ''}`}>
      {shortcuts.map((card, i) => <Card key={card.title} card={card} index={i} />)}
    </div>
  )
}

/** A slim row on phones, a tall card on wider screens. */
function Card({ card, index }) {
  return (
    <div className="flex" style={{ '--i': index, zIndex: shortcuts.length - index }}>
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
    </div>
  )
}
