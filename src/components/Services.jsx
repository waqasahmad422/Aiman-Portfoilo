import { Link } from 'react-router-dom'
import { ArrowRight, Shapes, Printer, PenTool, Smartphone, Package, Monitor, Type, Clapperboard } from 'lucide-react'
import { services } from '../data'
import { Reveal, SectionHead } from './Shared'

const Icons = { Shapes, Printer, PenTool, Smartphone, Package, Monitor, Type, Clapperboard }

export default function Services({ limit, home = false }) {
  const list = limit ? services.slice(0, limit) : services
  return (
    <section className="sec bg-burgundy/35">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead n="02" label="Services" title={home ? 'What I Do' : 'My Services'} sub="Design that is clear, consistent and built to be used — from a single logo to a full social campaign." className="!mb-12" />
          {home && <Link to="/services" className="btn btn-line mb-12">All Services <ArrowRight size={16} /></Link>}
        </div>
        <Reveal>
          <ul className="border-b border-white/20">
            {list.map(([t, d, icon], i) => {
              const Icon = Icons[icon]
              return (
                <li key={t} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 border-t border-white/20 px-2 py-6 transition duration-300 hover:bg-soft hover:text-ink sm:px-6 md:grid-cols-[70px_1.1fr_1.4fr_auto]">
                  <span className="font-display text-3xl text-accent transition group-hover:text-primary">0{i + 1}</span>
                  <h3 className="font-display text-4xl tracking-wide sm:text-5xl">{t}</h3>
                  <p className="col-span-3 row-start-2 text-sm font-light leading-relaxed text-white/75 transition group-hover:text-ink/80 md:col-span-1 md:col-start-3 md:row-start-1">{d}</p>
                  <Icon strokeWidth={1.4} className="h-9 w-9 text-accent transition group-hover:text-plum" />
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
