import { ArrowUpRight } from 'lucide-react'
import { site, work } from '../content.js'
import { Spark } from './Doodles.jsx'
import GithubIcon from './GithubIcon.jsx'
import { usePile } from './usePile.js'
import { Button, Reveal, SectionHead, bg } from './ui.jsx'

// The cards stop one after another and pile up. Only their frames shrink, so the words and the pictures stay sharp.
// Where they stop, how much they shrink and when they are covered is all in index.css (.pile).
function Project({ project, index, last }) {
  // The next card slides over this one. When a link in here gets keyboard focus, go to where
  // this card lies on top of the pile, so the focus ring is not hidden under the next card or the menu.
  const showOnFocus = (e) => {
    const holder = e.currentTarget
    if (getComputedStyle(holder).position !== 'sticky' || !e.target.matches(':focus-visible')) return
    const pile = holder.parentElement
    const step = holder.offsetHeight + parseFloat(getComputedStyle(pile).rowGap)
    const stuckAt = parseFloat(getComputedStyle(holder).top)
    let top = pile.getBoundingClientRect().top + window.scrollY + index * step - stuckAt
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
    <div style={{ '--i': index }} onFocus={showOnFocus}>
      <article className="relative h-full">
        <div aria-hidden="true" className="pile-frame card rim absolute inset-0 bg-white" />
        <div className="pile-words card relative grid content-start items-center gap-6 border-transparent! forced-colors:border-[Canvas]! p-5 min-[640px]:gap-8 min-[640px]:p-8 min-[1000px]:h-(--card-h) min-[1000px]:content-center min-[1000px]:grid-cols-[1fr_var(--shot-w)] min-[1000px]:gap-10 min-[1000px]:p-(--card-pad) min-[1000px]:max-[1240px]:grid-cols-2">
          <div className="order-2 px-1 pb-1 min-[1000px]:order-1">
            <h3 className="text-[29px] font-medium leading-tight tracking-[-0.04em] sm:text-[38px]">{project.title}</h3>
            <p lang="en" className="mt-1.5 text-[14px] uppercase sm:mt-2 sm:text-[15px]">{project.tags}</p>
            <p className="body mt-4 max-w-[400px] max-sm:text-[16.5px] max-sm:leading-[1.5] sm:mt-7 min-[640px]:max-[999px]:max-w-[560px]">{project.text}</p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Button href={project.demo} label={`${work.demoButton}: ${project.title}`}>{work.demoButton}</Button>
              {project.code && <Button href={project.code} label={`${work.codeButton}: ${project.title}`} icon={<GithubIcon />}>{work.codeButton}</Button>}
            </div>
          </div>
          <div className="relative order-1 min-[1000px]:order-2 min-[1000px]:w-[min(100%,var(--shot-w))] min-[1000px]:justify-self-end">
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
        </div>
      </article>
    </div>
  )
}

export default function Work() {
  const ref = usePile()
  const last = work.projects.length - 1
  return (
    <section id="projeler" className="wrap scroll-mt-28! pt-24 pb-28 lg:pt-36">
      <SectionHead title={work.title} text={work.intro} />
      <div ref={ref} style={{ '--last': last }} className="pile pile-work mt-14 grid auto-rows-fr lg:mt-16">
        {work.projects.map((p, i) => <Project key={p.title} project={p} index={i} last={last} />)}
      </div>
      <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
        <p className="lead">{work.more}</p>
        <Button href={`${site.github}?tab=repositories`}>{work.moreButton}</Button>
      </Reveal>
    </section>
  )
}
