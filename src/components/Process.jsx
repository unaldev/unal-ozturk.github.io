import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { numbers, process } from '../content.js'
import { Icon } from './Doodles.jsx'
import { useSmooth } from './smooth.js'
import { useFits } from './useFits.js'
import { useMedia } from './useMedia.js'
import { Button, Pill, Reveal, SectionHead, bg, fill, usePillDelay } from './ui.jsx'

// Where the first card sticks, and how much lower each next one does.
const WIDE = '(min-width: 1024px)'
const usePlace = () => (useMedia(WIDE) ? { base: 132, peek: 17 } : { base: 104, peek: 12 })

function Step({ step, index, total, progress, stacked }) {
  const calm = useReducedMotion()
  const { base, peek } = usePlace()
  const piled = stacked && !calm
  const from = index / total
  const scale = useTransform(progress, (p) => (piled && p > from ? 1 - 0.026 * (total - 1 - index) * (p - from) / (1 - from) : 1))
  return (
    <li style={{ top: base + index * peek }}>
      <article className="relative h-full">
        {/* Only the frame shrinks. The words keep their size and stay sharp. */}
        <motion.div aria-hidden="true" style={{ scale, willChange: piled ? 'transform' : 'auto' }} className={`card rim steady absolute inset-0 origin-top ${bg[step.color]}`} />
        <div className="card relative h-full min-h-[336px] border-transparent! p-7 sm:p-10 forced-colors:border-[Canvas]!">
        <div className="flex items-start justify-between">
          <span className="grid size-[74px] place-items-center rounded-full border-[1.5px] border-ink bg-white"><Icon name={step.icon} /></span>
          <span className="text-[18px] font-light">(0{index + 1})</span>
        </div>
        <h3 className="h3 mt-8">{step.title}</h3>
        <p className="body mt-3">{step.text}</p>
        </div>
      </article>
    </li>
  )
}

function Count({ to, suffix = '', index }) {
  const delay = usePillDelay(index)
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const calm = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (calm) return setN(to)
    const run = animate(0, to, { duration: 1.2, delay, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, calm, to, delay])
  // The hidden final number keeps the width steady, so the pills beside it do not shift while it counts.
  return (
    <span ref={ref} className="inline-grid">
      <span aria-hidden="true" className="[grid-area:1/1]">{n}{suffix}</span>
      <span aria-hidden="true" className="invisible [grid-area:1/1]">{to}{suffix}</span>
      <span className="sr-only">{to}{suffix}</span>
    </span>
  )
}

export default function Process() {
  const ref = useRef(null)
  const { base, peek } = usePlace()
  const wide = useMedia(WIDE)
  const fits = useFits(ref, base + peek * (process.steps.length - 2)) // the last card but one is the lowest that gets covered
  const stacked = wide || fits
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${base}px`, 'end end'] })
  const progress = useSmooth(scrollYProgress)
  return (
    <section id="surec" className="border-y-[1.5px] border-ink bg-lilac pt-32 pb-32 lg:pt-40">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_540px] lg:gap-24">
        <div className="self-start lg:sticky lg:top-[150px]">
          <Reveal>
            <h2 className="h2 max-w-[520px]">{process.title}</h2>
            <p className="body mt-7 max-w-[520px]">{process.text}</p>
            <div className="mt-9"><Button href="#iletisim">{process.button}</Button></div>
          </Reveal>
        </div>
        <ol ref={ref} className={`grid gap-[30px] max-lg:auto-rows-fr ${stacked ? 'piled' : ''}`}>
          {process.steps.map((s, i) => <Step key={s.title} step={s} index={i} total={process.steps.length} progress={progress} stacked={stacked} />)}
        </ol>
      </div>
      <div className="wrap mt-28">
        <SectionHead title={numbers.title} text={numbers.text} />
        <ul className="mx-auto mt-14 flex max-w-[1000px] flex-wrap justify-center gap-6">
          {numbers.items.map((it, i) => (
            <Pill key={it.label} index={i} className="h-[92px] gap-4 pl-7 pr-10">
              <span className={`outline-number text-[58px] font-semibold leading-none tracking-[-0.03em] ${fill[it.color]}`}><Count to={it.value} suffix={it.suffix} index={i} /></span>
              <span className="max-w-[150px] text-[17px] font-light leading-[1.3]">{it.label}</span>
            </Pill>
          ))}
        </ul>
      </div>
    </section>
  )
}
