import { Link } from 'react-router-dom'
import { Reveal } from './Shared'
import { nav } from '../data'

export default function PageHeader({ title, sub, crumb }) {
  const idx = nav.findIndex(([, l]) => l === (crumb || title.split(' ')[0]))
  const words = title.split(' ')
  const last = words.pop()
  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-burgundy pb-14 pt-40 md:pb-20 md:pt-48">
      <div className="wrap relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="label text-[11px] text-white/65"><Link to="/" className="hover:text-white">Home</Link> <span className="mx-2 text-accent" aria-hidden>/</span> <span aria-current="page" className="text-accent">{crumb || title}</span></nav>
          <h1 className="mt-5 font-display text-[clamp(4.5rem,16vw,11rem)] leading-[.86] tracking-wide">{words.join(' ')} <span className="outline-text">{last}</span></h1>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-white/80">{sub}</p>
        </Reveal>
        {idx >= 0 && <span aria-hidden className="outline-text pointer-events-none absolute -top-6 right-5 hidden font-display text-[14rem] leading-none opacity-40 lg:block">0{idx + 1}</span>}
      </div>
    </header>
  )
}
