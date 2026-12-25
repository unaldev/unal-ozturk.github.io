import { skills } from '../content.js'
import { Spark } from './Doodles.jsx'
import { Pill, SectionHead } from './ui.jsx'

export default function Skills() {
  return (
    <section id="yetkinlikler" className="wrap scroll-mt-28! pt-16 pb-40">
      <SectionHead title={skills.title} text={skills.text} />
      <ul className="mx-auto mt-14 flex max-w-[1010px] flex-wrap justify-center gap-x-7 gap-y-6">
        {skills.items.map((s, i) => (
          <Pill key={s.name} index={i} className="min-h-[60px] gap-2.5 px-6 text-[19px] font-medium tracking-[-0.02em] sm:text-[22px]">
            <Spark size={22} color={`var(--color-${s.color})`} />{s.name}
          </Pill>
        ))}
      </ul>
    </section>
  )
}
