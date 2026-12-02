import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { featured, services, tools, process } from '../data'
import { Reveal, SectionHead, SkillIcon, Marquee } from './Shared'

export function ServicesMarquee() {
  const words = [...services.map((s) => s[0]), 'Brand Identity', 'Motion & Cuts']
  return <Marquee items={words} className="bg-soft text-burgundy" />
}

export function FeaturedStrip() {
  const ref = useRef(null)
  const go = (d) => ref.current?.scrollBy({ left: d * 420, behavior: 'smooth' })
  return (
    <section className="sec overflow-hidden">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead n="03" label="Selected work" title="Featured Projects" className="!mb-10" />
          <div className="mb-10 flex gap-3">
            <button onClick={() => go(-1)} aria-label="Scroll left" className="grid h-12 w-12 place-items-center border-2 border-soft/40 transition hover:bg-soft hover:text-ink"><ArrowLeft size={18} /></button>
            <button onClick={() => go(1)} aria-label="Scroll right" className="grid h-12 w-12 place-items-center border-2 border-soft/40 transition hover:bg-soft hover:text-ink"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <div ref={ref} style={{ paddingInline: 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))', scrollPaddingInline: 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))' }} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6" tabIndex={0} aria-label="Featured projects, scroll horizontally">
        {featured.map((p, i) => (
          <Link key={p.src} to="/portfolio" className="group w-[min(78vw,340px)] shrink-0 snap-start">
            <div className="flex h-[min(70vw,420px)] items-center justify-center overflow-hidden border-2 border-white/15 bg-plum p-4 transition group-hover:border-accent">
              <img src={p.src} alt={p.title} loading="lazy" className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.04]" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div><p className="label text-[10px] text-accent">0{i + 1} · {p.category}</p><p className="mt-1 font-medium leading-snug">{p.title}</p></div>
              <ArrowUpRight size={20} className="mt-1 shrink-0 text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        ))}
      </div>
      <div className="wrap mt-6"><Link to="/portfolio" className="btn btn-solid">View All Work <ArrowRight size={16} /></Link></div>
    </section>
  )
}

export function SkillsTeaser() {
  return (
    <section className="sec bg-gradient-to-b from-soft via-soft to-blush/70 text-ink">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead light n="04" label="Toolkit" title="Tools I Work With" className="!mb-10" />
          <Link to="/skills" className="btn btn-dark-line mb-10">All Skills <ArrowRight size={16} /></Link>
        </div>
        <Reveal>
          <ul className="grid grid-cols-2 border-l border-t border-plum/25 sm:grid-cols-3 lg:grid-cols-6">
            {tools.map(([id, name]) => (
              <li key={id} className="group flex flex-col items-center gap-4 border-b border-r border-plum/25 px-4 py-8 text-center transition hover:bg-plum hover:text-soft">
                <span className="bg-burgundy p-3"><span className="block scale-75"><SkillIcon id={id} /></span></span>
                <span className="text-sm font-medium">{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="sec bg-burgundy/35">
      <div className="wrap">
        <SectionHead n="03" label="How I work" title="From Brief to Final Files" sub="A simple four-step process so you always know what happens next." />
        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {process.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <li className="border-t-2 border-accent pt-5">
                <span className="font-display text-7xl leading-none text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-4xl tracking-wide">{t}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/75">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="sec relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-plum">
      <div className="wrap relative text-center">
        <p className="label text-soft">Have a project in mind?</p>
        <h2 className="mx-auto mt-4 max-w-5xl font-display text-[clamp(3.5rem,11vw,9rem)] leading-[.88] tracking-wide">Let's work <span className="outline-text">together</span></h2>
        <p className="mx-auto mt-6 max-w-lg font-light text-white/90">A logo, social media campaign or print project — send me the details and I'll get back to you.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="btn btn-dark">Start a Project <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
