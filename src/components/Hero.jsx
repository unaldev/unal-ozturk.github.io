import { Fragment, useEffect, useRef, useState } from 'react'
import cup from '../assets/cup.svg'
import { hero, site } from '../content.js'
import { Bang, Rays, Spark, SpeechBubbles, Whoosh } from './Doodles.jsx'
import Shortcuts from './Shortcuts.jsx'
import { Rich } from './ui.jsx'

// Each piece of the greeting rises into place a little after the one before it. The movement itself is in
// index.css (.pop), so it starts with the page and does not wait for JavaScript.
const pop = (delay) => ({ style: { '--pop-delay': `${delay}s` } })

export default function Hero() {
  // Once the greeting has played, it is switched off (.played in index.css). Otherwise the stickers at the sides,
  // which only show on wide screens, would play again each time a narrow window is made wide.
  const box = useRef(null)
  const [played, setPlayed] = useState(false)
  useEffect(() => {
    const playing = box.current.getAnimations({ subtree: true }).filter((a) => a.animationName?.startsWith('pop'))
    Promise.allSettled(playing.map((a) => a.finished)).then(() => setPlayed(true))
  }, [])
  return (
    <section id="ana-sayfa" className="relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 bottom-[171px] border-b-[1.5px] border-ink bg-lilac" />
      <div className="wrap relative pt-[196px] lg:pt-[272px]">
        <div ref={box} className={played ? 'relative text-center played' : 'relative text-center'}>
          {/* Two lines on wide screens. On phones the two rows dissolve (max-sm:contents) and the words wrap by themselves
              into three larger lines, with a break after the photo. */}
          <h1 className="h1 hero-title max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:justify-center max-sm:gap-x-[0.22em]">
            <span className="flex flex-wrap items-center justify-center gap-x-[0.3em] max-sm:contents">
              <span {...pop(0.05)} className="pop">{hero.hello}<Bang /></span>
              <img {...pop(0.15)} src={site.heroPhoto} alt={`${site.name} portresi`} width="106" height="106" className="pop size-[1.15em] rounded-full border-[1.5px] border-ink object-cover" />
              <span aria-hidden="true" className="h-0 w-full sm:hidden" />
              <span {...pop(0.25)} className="pop">{hero.name}</span>
            </span>{' '}
            <span className="block max-sm:contents">
              {hero.role.split(' ').map((word, i) => <Fragment key={word}>{i > 0 && ' '}<span {...pop(0.35)} className="pop inline-block">{word}</span></Fragment>)}
            </span>
          </h1>
          <p {...pop(0.5)} className="pop lead mx-auto mt-6 max-w-[770px] sm:mt-8"><Rich>{hero.intro}</Rich></p>

          {/* Phones and tablets have no room at the sides, so two of the drawings float above the greeting. */}
          <div {...pop(0.6)} className="pop absolute -top-[58px] left-1 sm:left-6 xl:hidden"><SpeechBubbles size={58} className="float -rotate-6 [animation-delay:-2s]" /></div>
          <div {...pop(0.7)} className="pop absolute -top-[60px] right-3 sm:right-8 xl:hidden"><img src={cup} alt="" width="34" height="55" className="float [animation-delay:-1s]" /><Spark size={17} className="absolute -left-6 top-2" /></div>

          <div {...pop(0.7)} className="pop absolute -left-3 top-5 hidden min-[1400px]:-left-10 xl:block">
            <div className="float relative -rotate-12 rounded-full border-[1.5px] border-ink bg-sky px-5 py-2.5 text-[17px]">
              {hero.leftTag}
              <Spark size={30} className="absolute -left-1 -top-5" /><Spark size={15} className="absolute left-6 -top-6" />
              <Whoosh className="absolute -right-8 top-2" />
            </div>
          </div>
          <div {...pop(0.8)} className="pop absolute left-6 top-[208px] hidden xl:block"><SpeechBubbles className="float [animation-delay:-2s]" /></div>
          <div {...pop(0.75)} className="pop absolute right-12 top-2 hidden xl:block"><img src={cup} alt="" width="46" height="74" className="float [animation-delay:-1s]" /></div>
          <div {...pop(0.85)} className="pop absolute right-4 top-[244px] hidden min-[1400px]:-right-4 min-[1400px]:top-[212px] xl:block">
            <div className="float relative rotate-12 rounded-full border-[1.5px] border-ink bg-pink px-6 py-2.5 text-[17px] [animation-delay:-3s]">
              {hero.rightTag}
              <Spark size={24} color="#e4f5bd" className="absolute -left-2 -top-4" />
              <Rays size={38} className="absolute -right-[36px] -top-[21px] -rotate-12" />
            </div>
          </div>
        </div>

        <div className="mt-9 min-[700px]:mt-20 min-[1100px]:mt-[150px]"><Shortcuts /></div>
      </div>
    </section>
  )
}
