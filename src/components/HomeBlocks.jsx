import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { featured } from '../data'
import { Reveal, CountUp } from './Shared'
import { services } from '../data'

export function Stats() {
  const s = [[3.88, 2, '', 'CGPA out of 4.0'], [8, 0, '', 'Design services'], [25, 0, '+', 'Projects shown'], [3, 0, '', 'Languages spoken']]
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal className="glass grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/15">
        {s.map(([n, d, suf, l]) => (
          <div key={l} className="px-6 py-8 text-center"><p className="font-display text-6xl leading-none text-grad"><CountUp to={n} decimals={d} suffix={suf} /></p><p className="mt-2 text-sm font-light text-white/75">{l}</p></div>
        ))}
      </Reveal>
    </section>
  )
}

export function Marquee() {
  const words = [...services.map((s) => s[0]), 'Brand Identity', 'Motion & Cuts']
  const row = [...words, ...words]
  return (
    <div aria-hidden className="overflow-hidden border-y border-white/10 bg-burgundy/30 py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-3xl tracking-widest text-white/80">
        {row.map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="text-accent">✦</span></span>)}
      </div>
    </div>
  )
}

export function Process() {
  const steps = [['01', 'Discover', 'Understand the brand, audience and goal before a single shape is drawn.'], ['02', 'Concept', 'Sketch directions and pick the idea that communicates most clearly.'], ['03', 'Design', 'Build it with deliberate typography, color and layout, then refine the details.'], ['04', 'Deliver', 'Export production-ready files for social, print or web, with revisions as needed.']]
  return (
    <section className="section">
      <Reveal className="mb-10"><p className="kicker">How I work</p><h2 className="mt-2 font-display text-6xl leading-none tracking-wide sm:text-7xl">My Creative Process</h2></Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 80}>
            <div className="glass glass-hover h-full p-7">
              <span className="font-display text-6xl leading-none text-accent/80">{n}</span>
              <h3 className="mt-3 text-xl font-medium">{t}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-white/80">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Featured() {
  return (
    <section className="section">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div><p className="kicker">Selected work</p><h2 className="mt-2 font-display text-6xl leading-none tracking-wide sm:text-7xl">Featured Projects</h2></div>
        <Link to="/portfolio" className="btn btn-ghost">View All Work <ArrowRight size={16} /></Link>
      </Reveal>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {featured.map((p) => (
          <Link key={p.src} to="/portfolio" className="group relative mb-5 block break-inside-avoid overflow-hidden rounded-2xl shadow-glass">
            <img src={p.src} alt={p.title} loading="lazy" className="block h-auto w-full transition duration-500 group-hover:scale-[1.04]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy/95 to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100"><span className="block text-xs text-soft">{p.category}</span><span className="font-medium">{p.title}</span></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <Reveal className="glass relative overflow-hidden px-8 py-14 text-center sm:px-16">
        <h2 className="mx-auto max-w-3xl font-display text-5xl leading-none tracking-wide sm:text-7xl">Let's create something extraordinary together.</h2>
        <p className="mx-auto mt-4 max-w-xl font-light text-white/80">Have a logo, social media campaign or print project in mind? Send me the details.</p>
        <Link to="/contact" className="btn btn-solid mt-8">Start a Project</Link>
      </Reveal>
    </section>
  )
}
