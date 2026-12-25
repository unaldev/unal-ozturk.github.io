import { skills } from '../content.js'
import { Spark } from './Doodles.jsx'
import { Reveal, SectionHead } from './ui.jsx'

export default function Skills() {
  return (
    <section id="yetkinlikler" className="wrap scroll-mt-28! pt-16 pb-40">
      <SectionHead title={skills.title} text={skills.text} />
      <ul className="mx-auto mt-14 flex max-w-[1010px] flex-wrap justify-center gap-x-7 gap-y-6">
        {skills.items.map((s, i) => (
          <li key={s.name}>
            <Reveal delay={i * 0.07} className="flex min-h-[60px] items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-white px-6 text-[19px] font-medium tracking-[-0.02em] sm:text-[22px]">
              <Spark size={22} color={`var(--color-${s.color})`} />{s.name}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
