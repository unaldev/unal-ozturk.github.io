import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { site, work } from '../content.js'
import { Spark } from './Doodles.jsx'
import { useSmooth } from './smooth.js'
import { useMedia } from './useMedia.js'
import { Button, Reveal, SectionHead, bg } from './ui.jsx'

function Project({ project, index, total, progress }) {
  const calm = useReducedMotion()
  const stacked = useMedia('(min-width: 1000px)')
  // Cards stick one after another, 30px lower each time. The ones behind shrink by 5% per card,
  // so their top edges stay visible like a stack of paper.
  const last = total - 1
  const scale = useTransform(progress, [Math.min(index / last, 0.999), 1], [1, 1 - 0.05 * (last - index)])
  return (
    <div className="min-[1000px]:sticky" style={{ top: 130 + index * 30 }}>
      <motion.article style={stacked && !calm ? { scale, willChange: 'transform' } : undefined} className="card grid items-center gap-8 bg-white p-5 min-[640px]:p-8 min-[1000px]:h-[550px] min-[1000px]:grid-cols-[1fr_600px] min-[1000px]:gap-10 min-[1000px]:p-[58px] min-[1000px]:max-[1240px]:grid-cols-2">
        <div className="order-2 px-1 pb-2 min-[1000px]:order-1">
          <h3 className="text-[32px] font-medium leading-tight tracking-[-0.04em] sm:text-[38px]">{project.title}</h3>
          <p lang="en" className="mt-2 text-[15px] uppercase">{project.tags}</p>
          <p className="body mt-7 max-w-[400px]">{project.text}</p>
          <div className="mt-8"><Button href={project.demo}>{work.demoButton}</Button></div>
        </div>
        <div className="relative order-1 min-[1000px]:order-2">
          <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} demosunu aç`} className={`card relative block aspect-[600/432] overflow-hidden ${bg[project.color]}`}>
            <img src={project.image} alt={`${project.title} ekran görüntüsü`} loading="lazy" style={{ objectPosition: project.imagePosition || 'center top' }} className="absolute left-[4%] top-[9%] h-[91%] w-[92%] rounded-t-[14px] object-cover shadow-[0_0_0_1px_rgba(28,28,28,.08)]" />
          </a>
          {project.badge && (
            <p className="pointer-events-none absolute -right-2 -top-4 rotate-6 rounded-full border-[1.5px] border-ink bg-pink px-4 py-1.5 text-[15px] min-[640px]:-right-2.5 min-[640px]:-top-5 min-[640px]:px-5 min-[640px]:py-2 min-[640px]:text-[17px] min-[1000px]:-top-2">
              {project.badge}
              <Spark size={28} className="absolute -left-2 -top-4" />
            </p>
          )}
        </div>
      </motion.article>
    </div>
  )
}

export default function Work() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 130px', 'end 770px'] })
  const progress = useSmooth(scrollYProgress)
  return (
    <section id="projeler" className="wrap scroll-mt-28! pt-28 pb-28 lg:pt-36">
      <SectionHead title={work.title} text={work.intro} />
      <div ref={ref} className="mt-16 grid gap-6">
        {work.projects.map((p, i) => <Project key={p.title} project={p} index={i} total={work.projects.length} progress={progress} />)}
      </div>
      <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
        <p className="lead">{work.more}</p>
        <Button href={`${site.github}?tab=repositories`}>{work.moreButton}</Button>
      </Reveal>
    </section>
  )
}
