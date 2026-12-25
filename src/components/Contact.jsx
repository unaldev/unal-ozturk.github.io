import { about, contact, site } from '../content.js'
import { Chat, CurlyArrow, RoundBadge } from './Doodles.jsx'
import { contactHref } from './links.js'
import { Button, Reveal, external } from './ui.jsx'

export default function Contact() {
  return (
    <footer id="iletisim" className="relative bg-ink text-white">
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
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/60 py-11 text-[17px] sm:flex-row">
          <p className="text-center font-light sm:text-left">© {new Date().getFullYear()} {site.name}.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 sm:gap-x-8">
            <a className="hover:underline underline-offset-4" href="#projeler">Projeler</a>
            <a className="hover:underline underline-offset-4" href="#hakkimda">Hakkımda</a>
            <a className="hover:underline underline-offset-4" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            {site.instagram && <a className="hover:underline underline-offset-4" href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          </div>
        </div>
      </div>
    </footer>
  )
}
