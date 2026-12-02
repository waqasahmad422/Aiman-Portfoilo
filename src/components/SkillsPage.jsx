import { toolGroups, designSkills, strengths } from '../data'
import { Reveal, SectionHead, SkillIcon } from './Shared'

export function ToolGroups() {
  return (
    <section className="sec bg-gradient-to-b from-soft via-soft to-blush/70 text-ink">
      <div className="wrap">
        <SectionHead light n="01" label="Software" title="Tools & Software" sub="The programs I use every day, grouped by the kind of work they do." />
        <div className="space-y-14">
          {toolGroups.map((g) => (
            <div key={g.title}>
              <Reveal><h3 className="mb-5 font-display text-4xl tracking-wide text-plum">{g.title}</h3></Reveal>
              <Reveal>
                <ul className="grid border-l border-t border-plum/25 sm:grid-cols-2 lg:grid-cols-4">
                  {g.items.map(([id, name, use]) => (
                    <li key={id} className="group flex flex-col gap-4 border-b border-r border-plum/25 p-6 transition hover:bg-plum hover:text-soft">
                      <span className="w-fit bg-burgundy p-3"><SkillIcon id={id} /></span>
                      <h4 className="text-lg font-semibold">{name}</h4>
                      <p className="text-sm font-light leading-relaxed opacity-80">{use}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DesignSkills() {
  return (
    <section className="sec bg-burgundy/35">
      <div className="wrap">
        <SectionHead n="02" label="Craft" title="Design Skills" sub="What I can deliver, from first sketch to final files." />
        <Reveal>
          <ul className="flex flex-wrap gap-3">
            {designSkills.map((s) => <li key={s} className="border-2 border-soft/50 px-6 py-3 font-display text-3xl tracking-wide transition hover:bg-soft hover:text-ink">{s}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Strengths() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead n="03" label="Working style" title="Professional Strengths" />
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {strengths.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <li className="border-t-2 border-accent pt-5">
                <span className="font-display text-7xl leading-none text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-4xl leading-none tracking-wide">{t}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white/75">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
