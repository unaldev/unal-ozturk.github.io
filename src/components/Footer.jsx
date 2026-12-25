import { site } from '../content.js'

export default function Footer() {
  return (
    // It overlaps the section above by a pixel, so no thin line shows between the two on zoomed screens.
    <footer className="relative -mt-px bg-ink pt-px text-white">
      <div className="wrap">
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
