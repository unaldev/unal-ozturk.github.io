import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { site, work } from '../content.js'
import { Spark } from './Doodles.jsx'
import GithubIcon from './GithubIcon.jsx'
import { useSmooth } from './smooth.js'
import { useFits } from './useFits.js'
import { useMedia } from './useMedia.js'
import { Button, Reveal, SectionHead, bg } from './ui.jsx'

// The cards pile up wherever the window is tall enough for a whole card. The heights are in index.css (.pile).
const WIDE = '(min-width: 1000px)'
const PILE = `${WIDE} and (min-height: 552px), (max-width: 999.98px) and (min-height: 560px)`
// Where the first card sticks, and how much lower each next one does.
const usePlace = () => (useMedia(WIDE) ? { base: 130, peek: 30 } : { base: 104, peek: 12 })

function Project({ project, index, total, progress, scrolled, stacked }) {
  const calm = useReducedMotion()
  const { base, peek } = usePlace()
  // Cards stick one after another, a little lower each time. The frames of the ones behind shrink by 5% per card,
  // so their top edges stay visible like a stack of paper. The words and the picture keep their size and stay sharp.
  const last = total - 1
  const piled = stacked && !calm
  const from = index / last
  // When the cards are not piled up (any more, after a tablet is turned) every value goes back to normal by itself.
  const scale = useTransform(progress, (p) => (piled && p > from ? 1 - 0.05 * (last - index) * (p - from) / (1 - from) : 1))
  // Once the next card lies on top, only the upper edge of the frame still shows and the rest need not be drawn.
  // This goes by the page itself and not by the spring: on the way back the card has to be whole in time.
  const covered = useTransform(scrolled, (p) => piled && index < last && p > Math.min((index + 1) / last + 0.05, 0.995))
  const edgeOnly = useTransform(covered, (c) => (c ? 'inset(-3px -3px calc(100% - 90px))' : 'none'))
  const hidden = useTransform(covered, (c) => (c ? 'inset(0 0 100%)' : 'none'))
  // The next card slides over this one. When a link in here gets keyboard focus, go to where
  // this card lies on top of the pile, so the focus ring is not hidden under the next card or the menu.
  const showOnFocus = (e) => {
    if (!stacked || !e.target.matches(':focus-visible')) return
    const holder = e.currentTarget
    const pile = holder.parentElement
    const gap = parseFloat(getComputedStyle(pile).rowGap)
    let above = 0
    for (let card = holder.previousElementSibling; card; card = card.previousElementSibling) above += card.offsetHeight + gap
    const stuckAt = parseFloat(getComputedStyle(holder).top)
    let top = pile.getBoundingClientRect().top + window.scrollY + above - stuckAt
    // Nothing covers the last card and it keeps moving with the page. On a short screen it goes
    // a little further up, until the link fits above the bottom edge (but stays below the menu).
    if (index === last) {
      const link = e.target.getBoundingClientRect()
      const card = holder.getBoundingClientRect()
      const below = stuckAt + link.bottom - card.top - (window.innerHeight - 12)
      const room = stuckAt + link.top - card.top - 110
      top += Math.max(0, Math.min(below, room))
    }
    // One frame later: Safari brings the link into view by itself after this, and that would undo the move.
    requestAnimationFrame(() => window.scrollTo({ top }))
  }
  return (
    <div style={{ top: base + index * peek }} onFocus={showOnFocus}>
      <article className="relative">
        <motion.div aria-hidden="true" style={{ scale, clipPath: edgeOnly, willChange: piled ? 'transform' : 'auto' }} className="card rim steady absolute inset-0 bg-white max-[1000px]:origin-top" />
        <motion.div style={{ clipPath: hidden }} className="pile-card card relative grid items-center gap-5 sm:gap-8 border-transparent! forced-colors:border-[Canvas]! p-5 min-[640px]:p-8 min-[1000px]:h-(--card-h) min-[1000px]:grid-cols-[1fr_var(--shot-w)] min-[1000px]:gap-10 min-[1000px]:p-(--card-pad) min-[1000px]:max-[1240px]:grid-cols-2">
        <div className="order-2 px-1 pb-2 min-[1000px]:order-1">
          <h3 className="text-[clamp(23px,6.6vw,26px)] font-medium leading-tight tracking-[-0.04em] sm:text-[38px]">{project.title}</h3>
          <p lang="en" className="mt-1 text-[13px] uppercase sm:mt-2 sm:text-[15px]">{project.tags}</p>
          <p className="body mt-3 max-w-[400px] max-sm:text-[16px] max-sm:leading-[1.45] sm:mt-7 min-[640px]:max-[1000px]:max-w-[560px]">{project.text}</p>
          <div className="mt-4 flex flex-wrap gap-2.5 max-sm:whitespace-nowrap max-sm:[&>.btn]:flex-auto max-sm:[&>.btn]:px-1.5 sm:mt-8 sm:gap-3">
            <Button href={project.demo} label={`${work.demoButton}: ${project.title}`}>{work.demoButton}</Button>
            {project.code && <Button href={project.code} label={`${work.codeButton}: ${project.title}`} icon={<GithubIcon />}>{work.codeButton}</Button>}
          </div>
        </div>
        <div className="pile-shot relative order-1 min-[1000px]:order-2 min-[1000px]:w-[min(100%,var(--shot-w))] min-[1000px]:justify-self-end">
          <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} demosunu aç`} className={`shot-link card relative block aspect-[600/432] overflow-hidden ${bg[project.color]}`}>
            <img src={project.image} alt={`${project.title} ekran görüntüsü`} loading="lazy" style={{ objectPosition: project.imagePosition || 'center top' }} className="absolute left-[4%] top-[9%] h-[91%] w-[92%] rounded-t-[14px] object-cover shadow-[0_0_0_1px_rgba(28,28,28,.08)]" />
            <span aria-hidden="true" className="shot-arrow absolute bottom-3 right-3 grid h-10 w-[52px] place-items-center rounded-full border-[1.5px] border-ink bg-white min-[1000px]:bottom-4 min-[1000px]:right-4"><ArrowUpRight size={20} strokeWidth={1.6} /></span>
          </a>
          {project.badge && (
            <p className="pointer-events-none absolute -right-2 -top-4 rotate-6 rounded-full border-[1.5px] border-ink bg-pink px-4 py-1.5 text-[15px] min-[640px]:-right-2.5 min-[640px]:-top-5 min-[640px]:px-5 min-[640px]:py-2 min-[640px]:text-[17px] min-[1000px]:-top-2">
              {project.badge}
              <Spark size={28} className="absolute -left-2 -top-4" />
            </p>
          )}
        </div>
        </motion.div>
      </article>
    </div>
  )
}

export default function Work() {
  const ref = useRef(null)
  // The pile is complete when the last card reaches its place: its distance from the top, plus its own height.
  // A short window has shorter cards (see .pile in index.css), so the height is measured.
  const { base, peek } = usePlace()
  const wide = useMedia(WIDE)
  const tall = useMedia(PILE)
  const fits = useFits(ref, base + peek * (work.projects.length - 2)) // the last card but one is the lowest that gets covered
  const stacked = tall && (wide || fits)
  const [end, setEnd] = useState(770)
  useEffect(() => {
    const pile = ref.current
    const measure = () => setEnd(base + peek * (work.projects.length - 1) + pile.lastElementChild.offsetHeight)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(pile)
    return () => watch.disconnect()
  }, [base, peek])
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${base}px`, `end ${end}px`] })
  const progress = useSmooth(scrollYProgress)
  return (
    <section id="projeler" className="wrap scroll-mt-28! pt-28 pb-28 lg:pt-36">
      <SectionHead title={work.title} text={work.intro} />
      <div ref={ref} className={`pile mt-16 grid gap-6 ${stacked ? 'piled' : ''}`}>
        {work.projects.map((p, i) => <Project key={p.title} project={p} index={i} total={work.projects.length} progress={progress} scrolled={scrollYProgress} stacked={stacked} />)}
      </div>
      <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
        <p className="lead">{work.more}</p>
        <Button href={`${site.github}?tab=repositories`}>{work.moreButton}</Button>
      </Reveal>
    </section>
  )
}
