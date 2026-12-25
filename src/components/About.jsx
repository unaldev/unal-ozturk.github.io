import tape from '../assets/tape.svg'
import { about, site } from '../content.js'
import { RoundBadge } from './Doodles.jsx'
import StackIcon from './StackIcon.jsx'
import { Reveal, bg } from './ui.jsx'

// Three stacked pills, used as the photo frame.
const frame = 'M94 2H466A92 92 0 0 1 466 186A92 92 0 0 1 466 370A92 92 0 0 1 466 554H94A92 92 0 0 1 94 370A92 92 0 0 1 94 186A92 92 0 0 1 94 2Z'

export default function About() {
  return (
    <section id="hakkimda" className="wrap grid items-center gap-16 pt-36 pb-24 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-20 lg:pt-44">
      <Reveal className="relative mx-auto w-full max-w-[560px]">
        <svg viewBox="0 0 560 556" className="block w-full" role="img" aria-label={`${site.name} portresi`}>
          <defs><clipPath id="frame"><path d={frame} /></clipPath></defs>
          <image href={site.photo} width="560" height="560" preserveAspectRatio="xMidYMid slice" clipPath="url(#frame)" />
          <path d={frame} fill="none" stroke="#1c1c1c" strokeWidth="1.500" strokeLinejoin="round" />
        </svg>
        <img src={tape} alt="" className="absolute left-[51.9%] -top-[35px] w-[44.8%] -translate-x-1/2" />
        <RoundBadge href="#iletisim" aria-label="İletişim bölümüne git" text={about.badge} className="absolute bottom-[3%] left-[3%] scale-90 origin-bottom-left sm:scale-100" />
      </Reveal>
      <div>
        <Reveal>
          <h2 className="h2">{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p} className="body mt-5">{p}</p>)}
        </Reveal>
        <Reveal className="mt-10" delay={0.1}>
          <h3 className="h3">{about.stackTitle}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {about.stack.map((t) => (
              <li key={t.name} className={`stack-tile ${bg[t.color]}`}>
                <StackIcon name={t.icon} />
                <span>{t.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
