import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { img, profile } from '../data'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-burgundy">
      <div className="wrap grid min-h-[100svh] items-end gap-6 pt-24 lg:grid-cols-[1.05fr_.95fr]">
        <div className="pb-12 lg:pb-16">
          <p className="label flex items-center gap-3 text-accent"><span className="h-px w-12 bg-accent" />Portfolio · {new Date().getFullYear()}</p>
          <h1 className="mt-6 font-display text-[clamp(3.8rem,min(21vw,15.5vh),10rem)] lg:text-[clamp(3.8rem,min(14vw,15.5vh),10rem)] leading-[.86] tracking-wide">
            <span className="block">Graphic</span>
            <span className="outline-text block">Designer</span>
            <span className="block">&amp; Video</span>
            <span className="block text-accent">Editor</span>
            <span className="sr-only"> — {profile.name}</span>
          </h1>
          <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-white/85">Hi, I'm <b className="font-semibold text-white">{profile.name}</b>. Designing ideas into reality — logos, social media, print and web layouts.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/portfolio" className="btn btn-solid">View My Work <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-line">Contact Me</Link>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm font-light text-white/65"><MapPin size={15} /> {profile.location}</p>
        </div>

        <div className="relative mx-auto flex w-full max-w-sm items-end justify-center self-end lg:max-w-none">
          <div aria-hidden className="absolute inset-x-4 bottom-0 top-16 rounded-t-[999px] bg-primary" />
          <div aria-hidden className="absolute -right-2 top-4 h-40 w-40 animate-spinslow rounded-full border-2 border-dashed border-accent/70" />
          <img src={img('hero.png')} alt={`Illustrated portrait of ${profile.name}`} width="335" height="734" fetchpriority="high" className="relative z-10 h-[56vh] max-h-[600px] w-auto" />
          <span className="label absolute left-0 top-1/3 z-20 -rotate-6 bg-soft px-4 py-2 text-[11px] text-burgundy shadow-lg">Certified Graphic Designer</span>
        </div>
      </div>
    </section>
  )
}
