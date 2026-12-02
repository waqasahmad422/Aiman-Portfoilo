import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { profile, nav, services, img } from '../data'
import { Socials } from './Shared'

export default function Footer() {
  const h = 'label mb-5 text-accent'
  const a = 'text-sm font-light text-white/75 transition hover:text-white'
  return (
    <footer className="overflow-hidden bg-gradient-to-b from-burgundy/70 to-ink">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3"><img src={`${import.meta.env.BASE_URL}logo-icon.svg`} alt="" width="44" height="44" className="h-11 w-11" /><span className="font-display text-3xl tracking-widest">AIMAN ALI</span></div>
          <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-white/70">Graphic designer and video editor specializing in logo design, branding and creative digital content. Certified at Arfa Karim Technology Incubator, Peshawar.</p>
          <Socials size={17} className="mt-6" />
        </div>
        <nav aria-label="Footer"><h2 className={h}>Navigate</h2><ul className="space-y-3">{nav.map(([to, l]) => <li key={to}><Link className={a} to={to}>{l}</Link></li>)}</ul></nav>
        <div><h2 className={h}>Services</h2><ul className="space-y-3">{services.map(([t]) => <li key={t}><Link className={a} to="/services">{t}</Link></li>)}</ul></div>
        <div>
          <h2 className={h}>Get in touch</h2>
          <ul className="space-y-4 text-sm font-light text-white/80">
            <li><a className="flex gap-3 hover:text-white" href={`mailto:${profile.email}`}><Mail size={18} className="shrink-0 text-accent" /><span className="break-all">{profile.email}</span></a></li>
            <li><a className="flex gap-3 hover:text-white" href={profile.whatsapp}><MessageCircle size={18} className="shrink-0 text-accent" />WhatsApp: {profile.phone}</a></li>
            <li><a className="flex gap-3 hover:text-white" href={`tel:${profile.phone}`}><Phone size={18} className="shrink-0 text-accent" />{profile.phone}</a></li>
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-accent" />{profile.location}</li>
          </ul>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" className="mt-6 flex items-center gap-4"><img src={img('linkedin-qr.png')} loading="lazy" alt="QR code for Aiman's LinkedIn profile" className="h-20 w-auto" /><span className="text-xs font-light text-white/65">Scan to view my LinkedIn profile</span></a>
        </div>
      </div>
      <div aria-hidden className="outline-text select-none whitespace-nowrap text-center font-display text-[21vw] leading-[.8] opacity-50">AIMAN ALI</div>
      <div className="border-t border-white/10 py-6">
        <div className="wrap flex flex-col items-center justify-between gap-2 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Aiman Ali. All rights reserved.</p>
          <p>Designed &amp; created by Aiman Ali · {profile.location}</p>
        </div>
      </div>
    </footer>
  )
}
