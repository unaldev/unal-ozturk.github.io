import { useEffect, useRef, useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { nav, site } from '../content.js'
import GithubIcon from './GithubIcon.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import { RollText } from './ui.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  // Escape closes the menu and puts the focus back on its button.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <header className="pointer-events-none sticky top-5 z-50 mt-10 -mb-10 h-0">
      <div className="menu-bar card pointer-events-auto bg-white">
        <div className="flex h-[74px] items-center justify-between pl-5 pr-4 sm:pr-5">
          <a href="#ana-sayfa" className="text-[23px] font-medium tracking-[-0.04em] sm:text-[27px]">{site.name}</a>
          <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-9 text-[18px] lg:flex" aria-label="Ana menü">
            {nav.map((n) => <a key={n.href} href={n.href}><RollText>{n.label}</RollText></a>)}
          </nav>
          <div className="flex items-center gap-2.5">
            <a className="iconbtn" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            {site.instagram && <a className="iconbtn" href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>}
            {site.linkedin && <a className="iconbtn text-[17px] font-bold" href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
            {site.email && <a className="iconbtn" href={`mailto:${site.email}`} aria-label="E-posta"><Mail size={18} /></a>}
            <button ref={toggle} className="iconbtn lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}>
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" className="grid gap-1 border-t-[1.5px] border-ink p-4 lg:hidden" aria-label="Mobil menü">
            {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-2.5 text-[19px] active:bg-lilac">{n.label}</a>)}
          </nav>
        )}
      </div>
    </header>
  )
}
