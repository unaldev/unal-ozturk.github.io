import { motion } from 'motion/react'
import cup from '../assets/cup.svg'
import { hero, site } from '../content.js'
import { Bang, Rays, Spark, SpeechBubbles, Whoosh } from './Doodles.jsx'
import Shortcuts from './Shortcuts.jsx'
import { Rich } from './ui.jsx'

const pop = (delay) => ({
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Hero() {
  return (
    <section id="ana-sayfa" className="relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 bottom-[171px] border-b-[1.5px] border-ink bg-lilac" />
      <div className="wrap relative pt-[190px] lg:pt-[272px]">
        <div className="relative text-center">
          <h1 className="h1 hero-title">
            <span className="flex flex-wrap items-center justify-center gap-x-[0.3em]">
              <motion.span {...pop(0.05)}>{hero.hello}<Bang /></motion.span>
              <motion.img {...pop(0.15)} src={site.heroPhoto} alt={`${site.name} portresi`} width="106" height="106" className="size-[1.15em] rounded-full border-[1.5px] border-ink object-cover" />
              <motion.span {...pop(0.25)}>{hero.name}</motion.span>
            </span>
            <motion.span {...pop(0.35)} className="block">{hero.role}</motion.span>
          </h1>
          <motion.p {...pop(0.5)} className="lead mx-auto mt-8 max-w-[770px]"><Rich>{hero.intro}</Rich></motion.p>

          <motion.div {...pop(0.7)} className="absolute -left-3 top-5 hidden min-[1400px]:-left-10 xl:block">
            <div className="float relative -rotate-12 rounded-full border-[1.5px] border-ink bg-sky px-5 py-2.5 text-[17px]">
              {hero.leftTag}
              <Spark size={30} className="absolute -left-1 -top-5" /><Spark size={15} className="absolute left-6 -top-6" />
              <Whoosh className="absolute -right-8 top-2" />
            </div>
          </motion.div>
          <motion.div {...pop(0.8)} className="absolute left-6 top-[208px] hidden xl:block"><SpeechBubbles className="float [animation-delay:-2s]" /></motion.div>
          <motion.div {...pop(0.75)} className="absolute right-12 top-2 hidden xl:block"><img src={cup} alt="" width="46" height="74" className="float [animation-delay:-1s]" /></motion.div>
          <motion.div {...pop(0.85)} className="absolute right-4 top-[244px] hidden min-[1400px]:-right-4 min-[1400px]:top-[212px] xl:block">
            <div className="float relative rotate-12 rounded-full border-[1.5px] border-ink bg-pink px-6 py-2.5 text-[17px] [animation-delay:-3s]">
              {hero.rightTag}
              <Spark size={24} color="#e4f5bd" className="absolute -left-2 -top-4" />
              <Rays size={38} className="absolute -right-[36px] -top-[21px] -rotate-12" />
            </div>
          </motion.div>
        </div>

        <div className="mt-20 min-[1100px]:mt-[150px]"><Shortcuts /></div>
      </div>
    </section>
  )
}
