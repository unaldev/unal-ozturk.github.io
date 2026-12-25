import { quote } from '../content.js'
import { Reveal, Rich } from './ui.jsx'

export default function Quote() {
  return (
    <section className="wrap border-t-[1.5px] border-ink py-28 lg:py-36">
      <Reveal className="mx-auto max-w-[940px] text-center">
        <figure>
          <svg width="62" viewBox="0 0 62 46" className="mx-auto" aria-hidden="true">
            <path id="q" d="M3 43V24C3 11 9 4 23 3v8c-6 1-8 4-8 10h9v22Z" fill="#ffe5a3" stroke="#1c1c1c" strokeWidth="1.800" strokeLinejoin="round" /><use href="#q" x="34" />
          </svg>
          <blockquote className="mt-9 text-[clamp(30px,4.200vw,54px)] font-medium leading-[1.18] tracking-[-0.04em] text-balance">“{quote.text}”</blockquote>
          <figcaption className="lead mt-8"><Rich>{quote.note}</Rich></figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
