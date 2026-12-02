import { languages, hobbies } from '../data'
import { Reveal, SectionHead } from './Shared'

export default function LangHobbies() {
  return (
    <section className="sec bg-burgundy/35">
      <div className="wrap">
        <SectionHead n="03" label="Beyond work" title="Languages & Hobbies" />
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="label mb-4 text-accent">Languages</h3>
            <ul className="border-b border-white/20">{languages.map(([l, lvl]) => (
              <li key={l} className="flex items-baseline justify-between border-t border-white/20 py-4"><span className="font-display text-4xl tracking-wide">{l}</span><span className="label text-[11px] text-soft">{lvl}</span></li>
            ))}</ul>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="label mb-4 text-accent">Hobbies</h3>
            <ul className="flex flex-wrap gap-3">{hobbies.map((h) => (
              <li key={h} className="border-2 border-soft/50 px-5 py-3 font-display text-2xl tracking-wide transition hover:bg-soft hover:text-ink">{h}</li>
            ))}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
