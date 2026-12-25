import { about, contact } from '../content.js'
import { Chat, CurlyArrow, RoundBadge } from './Doodles.jsx'
import { contactHref } from './links.js'
import { Button, Reveal, external } from './ui.jsx'

export default function Contact() {
  return (
    <section id="iletisim" className="relative bg-ink text-white">
      <div className="wrap relative">
        <RoundBadge href={contactHref} {...external(contactHref)} aria-label="İletişime geçin" color="#ffe5a3" text={about.badge} className="absolute -top-16 right-2 lg:right-10" />
        <div className="pt-36 pb-32 text-center lg:pt-40">
          <Reveal className="flex flex-col items-center">
            <Chat />
            <h2 className="h1 mt-10 max-w-[760px] text-balance">{contact.title}</h2>
            <p className="lead mt-8 max-w-[620px]">{contact.text}</p>
            <div className="relative mt-12">
              <Button href={contactHref}>{contact.button}</Button>
              <div className="absolute left-[calc(100%+22px)] top-5 hidden w-[170px] sm:block">
                <CurlyArrow />
                <p className="-rotate-6 text-left font-hand text-[27px] leading-[0.95]">{contact.handwritten}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
