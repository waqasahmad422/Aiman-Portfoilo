import { Award } from 'lucide-react'
import { education, certification } from '../data'
import { Reveal, SectionHead } from './Shared'

export default function Education() {
  return (
    <section className="sec bg-burgundy/35">
      <div className="wrap">
        <SectionHead n="02" label="Background" title="Education & Certification" />
        <Reveal>
          <ol className="border-b border-white/20">
            {education.map((e) => (
              <li key={e.year} className="grid gap-2 border-t border-white/20 py-7 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-8">
                <span className="font-display text-6xl leading-none text-accent">{e.year}</span>
                <div><h3 className="text-xl font-medium leading-snug">{e.title}</h3><p className="mt-1 text-sm font-light text-white/75">{e.place}</p></div>
                <p className="label text-[11px] text-soft md:text-right">{e.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={100} className="mt-14 grid items-center gap-6 border-2 border-soft bg-soft p-8 text-ink sm:grid-cols-[auto_1fr_auto] sm:p-10">
          <span className="grid h-16 w-16 place-items-center bg-plum text-soft"><Award size={30} strokeWidth={1.5} /></span>
          <div><p className="label text-primary">Certification</p><h3 className="mt-1 font-display text-4xl tracking-wide text-plum">{certification.title}</h3><p className="text-sm font-light text-ink/80">{certification.place}</p></div>
          <p className="label text-[11px] text-plum sm:text-right">{certification.length}<br />{certification.date}</p>
        </Reveal>
      </div>
    </section>
  )
}
