import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react'
import { profile, img } from '../data'
import { Reveal, Socials } from './Shared'

const Row = ({ Icon, label, value, href }) => {
  const inner = (<>
    <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-soft/40"><Icon size={18} /></span>
    <span><span className="label block text-[10px] text-accent">{label}</span><span className="break-all text-[15px]">{value}</span></span>
  </>)
  const cls = 'flex items-center gap-4 py-3'
  return href ? <a href={href} className={`${cls} transition hover:text-accent`}>{inner}</a> : <div className={cls}>{inner}</div>
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  // No backend: the form opens the visitor's email app addressed to Aiman.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject') || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section className="bg-burgundy pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="label flex items-center gap-3 text-accent"><span className="h-px w-12 bg-accent" />Contact</p>
          <h1 className="mt-5 font-display text-[clamp(4.5rem,13vw,9.5rem)] leading-[.86] tracking-wide">Let's <span className="outline-text">talk</span></h1>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-white/80">Designing ideas into reality — tell me about your project and I'll get back to you.</p>
          <a href={`mailto:${profile.email}`} className="mt-8 flex items-center gap-2 break-all font-display text-3xl tracking-wide text-accent hover:text-white sm:text-4xl">{profile.email}<ArrowUpRight className="shrink-0" /></a>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            <Row Icon={MessageCircle} label="WhatsApp" value={profile.phone} href={profile.whatsapp} />
            <Row Icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
            <Row Icon={MapPin} label="Location" value={profile.location} />
          </div>
          <div className="mt-8 flex items-center gap-5">
            <Socials />
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="Open LinkedIn profile" className="ml-auto"><img src={img('linkedin-qr.png')} loading="lazy" alt="QR code to view Aiman's LinkedIn profile" className="h-24 w-auto" /></a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="grid gap-7 bg-soft p-7 text-ink sm:grid-cols-2 sm:p-10">
            <h2 className="font-display text-4xl tracking-wide text-plum sm:col-span-2">Send a message</h2>
            <div><label className="label text-[10px] text-plum" htmlFor="n">Name</label><input id="n" name="name" required autoComplete="name" placeholder="Your name" className="input" /></div>
            <div><label className="label text-[10px] text-plum" htmlFor="e">Email</label><input id="e" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input" /></div>
            <div className="sm:col-span-2"><label className="label text-[10px] text-plum" htmlFor="s">Subject</label><input id="s" name="subject" placeholder="What is it about?" className="input" /></div>
            <div className="sm:col-span-2"><label className="label text-[10px] text-plum" htmlFor="m">Message</label><textarea id="m" name="message" required rows={5} placeholder="Tell me about your project" className="input resize-none" /></div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button className="btn btn-dark" type="submit">Send Message <ArrowUpRight size={16} /></button>
              {sent && <span className="text-sm text-plum" role="status">Your email app should open with the message ready to send.</span>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
