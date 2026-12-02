import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { img, profile, services, projects, languages } from '../data'
import { Reveal, CountUp } from './Shared'

function Stats() {
  const s = [[3.88, 2, '', 'CGPA out of 4.0'], [services.length, 0, '', 'Design services'], [projects.length, 0, '+', 'Projects shown'], [languages.length, 0, '', 'Languages']]
  return (
    <dl className="mt-12 grid grid-cols-2 border-t-2 border-plum sm:grid-cols-4">
      {s.map(([n, d, suf, l], i) => (
        <div key={l} className={`py-6 pr-4 ${i > 0 ? 'sm:border-l sm:border-plum/25 sm:pl-6' : ''}`}>
          <dt className="order-2 mt-1 text-xs font-medium text-ink/70">{l}</dt>
          <dd className="font-display text-6xl leading-none text-plum"><CountUp to={n} decimals={d} suffix={suf} /></dd>
        </div>
      ))}
    </dl>
  )
}

export default function About({ teaser = false }) {
  const b = 'font-semibold text-plum'
  return (
    <section className="sec bg-gradient-to-b from-soft via-soft to-blush/70 text-ink">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full bg-primary" />
          <div className="relative bg-plum p-6">
            <img src={img('camera.png')} width="580" height="700" loading="lazy" alt="Pink digital camera framing a character illustration of Aiman" className="animate-float" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="label flex items-center gap-3 text-primary"><span>01</span><span className="h-px w-12 bg-primary" />About me</p>
          <h2 className="mt-4 font-display text-6xl leading-[.9] tracking-wide text-plum sm:text-8xl">Hello, I'm <span className="outline-ink">{profile.name}</span></h2>
          <div className="mt-8 max-w-2xl space-y-5 text-[17px] font-light leading-relaxed text-ink/85">
            <p>A motivated, results-driven <span className={b}>Political Science</span> graduate with an outstanding <span className={b}>CGPA of 3.88/4.0</span> and a certified <span className={b}>Graphic Designer</span> from <span className={b}>Arfa Karim Technology Incubator, Peshawar</span>.</p>
            <p>I combine the analytical thinking and research skills from my studies with creative design to deliver visuals that communicate clearly.</p>
            {!teaser && <p>Known for strong communication, a collaborative spirit, and the ability to adapt in fast-paced environments.</p>}
          </div>
          <Stats />
          {teaser && <Link to="/about" className="btn btn-dark mt-4">More About Me <ArrowRight size={16} /></Link>}
        </Reveal>
      </div>
    </section>
  )
}
