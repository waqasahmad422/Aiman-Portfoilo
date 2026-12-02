import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Linkedin, ArrowUpRight } from 'lucide-react'
import { nav, profile } from '../data'
import { Socials } from './Shared'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [open])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled && !open ? 'bg-burgundy/95 shadow-[0_1px_0_rgba(233,214,226,.18)] backdrop-blur' : ''}`}>
        <div className="wrap flex h-[76px] items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label={`${profile.name} — home`}>
            <span className="grid h-11 w-11 place-items-center bg-soft font-display text-2xl leading-none text-burgundy">AA</span>
            <span className="hidden leading-none sm:block"><span className="block font-display text-2xl tracking-widest">AIMAN ALI</span><span className="label mt-1 block text-[10px] text-accent">{profile.role}</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile" className="hidden h-11 w-11 place-items-center border-2 border-soft/40 transition hover:bg-soft hover:text-ink sm:grid"><Linkedin size={17} /></a>
            <Link to="/contact" className="btn btn-solid hidden !py-2.5 md:inline-flex">Hire Me</Link>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 items-center gap-3 border-2 border-soft/40 px-4 transition hover:bg-soft hover:text-ink">
              <span className="label hidden sm:inline">{open ? 'Close' : 'Menu'}</span>{open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="site-menu" className="fixed inset-0 z-40 animate-fadeup overflow-y-auto bg-ink">
          <div className="wrap grid min-h-full gap-12 pb-10 pt-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <nav aria-label="Main">
              <ul>
                {nav.map(([to, l], i) => (
                  <li key={to}>
                    <NavLink to={to} end={to === '/'}
                      className={({ isActive }) => `group flex items-baseline gap-5 border-b border-white/10 py-2 font-display text-[clamp(3.2rem,9vw,6.5rem)] leading-none tracking-wide transition-all duration-300 hover:pl-4 hover:text-accent ${isActive ? 'text-accent' : ''}`}>
                      <span className="label w-8 text-[11px] text-primary">0{i + 1}</span>{l}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-8 pb-2">
              <div>
                <p className="label text-accent">Get in touch</p>
                <a href={`mailto:${profile.email}`} className="mt-3 flex items-center gap-2 break-all font-display text-3xl tracking-wide hover:text-accent">{profile.email}<ArrowUpRight size={22} className="shrink-0" /></a>
                <p className="mt-2 font-light text-white/75">{profile.phone}</p>
                <p className="font-light text-white/75">{profile.location}</p>
              </div>
              <Socials />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
