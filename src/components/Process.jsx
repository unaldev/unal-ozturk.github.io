import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { numbers, process } from '../content.js'
import { Icon } from './Doodles.jsx'
import { useSmooth } from './smooth.js'
import { useMedia } from './useMedia.js'
import { Button, Reveal, SectionHead, bg, fill } from './ui.jsx'

function Step({ step, index, total, progress }) {
  const calm = useReducedMotion()
  const stacked = useMedia('(min-width: 1024px)')
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.026])
  return (
    <div className="lg:sticky" style={{ top: 132 + index * 17 }}>
      <motion.article style={stacked && !calm ? { scale, willChange: 'transform' } : undefined} className={`card min-h-[336px] origin-top p-7 sm:p-10 ${bg[step.color]}`}>
        <div className="flex items-start justify-between">
          <span className="grid size-[74px] place-items-center rounded-full border-[1.5px] border-ink bg-white"><Icon name={step.icon} /></span>
          <span className="text-[18px] font-light">(0{index + 1})</span>
        </div>
        <h3 className="h3 mt-8">{step.title}</h3>
        <p className="body mt-3">{step.text}</p>
      </motion.article>
    </div>
  )
}

function Count({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const calm = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (calm) return setN(to)
    const run = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, calm, to])
  return <span ref={ref}><span aria-hidden="true">{n}</span><span className="sr-only">{to}</span></span>
}

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 132px', 'end end'] })
  const progress = useSmooth(scrollYProgress)
  return (
    <section id="surec" className="border-y-[1.5px] border-ink bg-lilac pt-32 pb-32 lg:pt-40">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_540px] lg:gap-24">
        <div className="self-start lg:sticky lg:top-[150px]">
          <Reveal>
            <h2 className="h2 max-w-[520px]">{process.title}</h2>
            <p className="body mt-7 max-w-[520px]">{process.text}</p>
            <div className="mt-9"><Button href="#projeler">{process.button}</Button></div>
          </Reveal>
        </div>
        <div ref={ref} className="grid gap-[30px]">
          {process.steps.map((s, i) => <Step key={s.title} step={s} index={i} total={process.steps.length} progress={progress} />)}
        </div>
      </div>
      <div className="wrap mt-28">
        <SectionHead title={numbers.title} text={numbers.text} />
        <ul className="mx-auto mt-14 flex max-w-[1000px] flex-wrap justify-center gap-6">
          {numbers.items.map((it, i) => (
            <li key={it.label}>
              <Reveal delay={i * 0.08} className="flex h-[92px] items-center gap-4 rounded-full border-[1.5px] border-ink bg-white pl-7 pr-10">
                <span className={`outline-number text-[58px] font-semibold leading-none tracking-[-0.03em] ${fill[it.color]}`}><Count to={it.value} /></span>
                <span className="max-w-[150px] text-[17px] font-light leading-[1.3]">{it.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
