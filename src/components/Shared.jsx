import { useEffect, useRef, useState } from 'react'
import { Linkedin, Instagram, Facebook, Palette } from 'lucide-react'
import { profile } from '../data'

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.1 })
    ref.current && io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}>
      {children}
    </div>
  )
}

// Section heading: small numbered label, big Bebas title, optional intro. `light` = on the pale plum background.
export function SectionHead({ n, label, title, sub, light = false, className = '' }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${className}`}>
      <p className={`label flex items-center gap-3 ${light ? 'text-primary' : 'text-accent'}`}><span>{n}</span><span className={`h-px w-12 ${light ? 'bg-primary' : 'bg-accent'}`} />{label}</p>
      <h2 className={`mt-4 max-w-4xl font-display text-6xl leading-[.9] tracking-wide sm:text-8xl ${light ? 'text-plum' : ''}`}>{title}</h2>
      {sub && <p className={`mt-5 max-w-xl font-light leading-relaxed ${light ? 'text-ink/75' : 'text-white/80'}`}>{sub}</p>}
    </Reveal>
  )
}

export function Marquee({ items, className = '' }) {
  const row = [...items, ...items]
  return (
    <div aria-hidden className={`overflow-hidden py-5 ${className}`}>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-3xl tracking-widest">
        {row.map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="text-primary">✦</span></span>)}
      </div>
    </div>
  )
}

export function Socials({ size = 18, className = '', tone = 'dark' }) {
  const all = [[Linkedin, 'LinkedIn', profile.socials.linkedin], [Instagram, 'Instagram', profile.socials.instagram], [Facebook, 'Facebook', profile.socials.facebook], [Palette, 'Behance', profile.socials.behance]]
  const live = all.filter(([, , href]) => href && href !== '#') // icons without a real URL stay hidden
  if (!live.length) return null
  const cls = tone === 'dark' ? 'border-soft/40 hover:bg-soft hover:text-ink' : 'border-burgundy/40 hover:bg-burgundy hover:text-soft'
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {live.map(([Icon, label, href]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={label}
          className={`grid h-11 w-11 place-items-center border-2 transition ${cls}`}><Icon size={size} /></a>
      ))}
    </div>
  )
}

// Software marks redrawn in the portfolio palette only (plum, mauve, pink, white).
export function SkillIcon({ id }) {
  const sq = (back, t) => (
    <svg viewBox="0 0 100 100" className="h-20 w-20">
      <rect x="22" y="6" width="72" height="72" rx="10" fill={back} />
      <rect x="6" y="22" width="72" height="72" rx="10" fill="#350D27" stroke="#E9D6E2" strokeOpacity=".35" />
      <text x="42" y="70" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="38" fill={back}>{t}</text>
    </svg>
  )
  switch (id) {
    case 'ai': return sq('#B7799B', 'Ai')
    case 'ps': return sq('#98577E', 'Ps')
    case 'pr': return sq('#E9D6E2', 'Pr')
    case 'canva': return (
      <svg viewBox="0 0 100 100" className="h-20 w-20"><defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9D6E2" /><stop offset="1" stopColor="#98577E" /></linearGradient></defs>
        <circle cx="50" cy="50" r="46" fill="url(#cv)" /><text x="50" y="72" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontWeight="700" fontSize="62" fill="#350D27">C</text></svg>)
    case 'corel': return (
      <svg viewBox="0 0 100 100" className="h-20 w-20"><circle cx="50" cy="50" r="45" fill="none" stroke="#B7799B" strokeWidth="4" />
        <path d="M50 16c-16 0-24 12-24 26 0 12 8 22 20 30h8c12-8 20-18 20-30 0-14-8-26-24-26z" fill="#E9D6E2" /><path d="M50 16v56M38 20c-6 14-4 34 8 52M62 20c6 14 4 34-8 52" stroke="#521D3C" strokeWidth="2" fill="none" /><rect x="43" y="76" width="14" height="7" rx="2" fill="#E9D6E2" /></svg>)
    default: return (
      <svg viewBox="0 0 100 100" className="h-20 w-20"><path d="M18 26 58 8l24 8v68l-24 8-40-18z" fill="#B7799B" /><path d="M42 34 66 27v46l-24-7z" fill="#350D27" opacity=".75" /><path d="M18 74 58 92l24-8-40-14z" fill="#E9D6E2" opacity=".85" /></svg>)
  }
}

export function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') { setV(to); return }
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => { const k = Math.min((t - t0) / 1400, 1); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

// Slide-style decoration: faint animated curves + glowing particles (fixed behind all pages).
export function Background() {
  const dots = Array.from({ length: 26 }, (_, i) => ({ l: (i * 37) % 100, t: (i * 53) % 100, d: (i % 7) * 0.8, s: 2 + (i % 3) }))
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ background: 'linear-gradient(180deg, #8f5079 0%, #753653 28%, #521D3C 62%, #350D27 100%)' }}>
      <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#E9D6E2" strokeWidth="1">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} className="animate-drift" strokeDasharray="300 300" opacity={0.5 - i * 0.06} d={`M-100 ${700 - i * 90} C 300 ${300 + i * 60}, 700 ${1000 - i * 70}, 1700 ${200 + i * 110}`} />
        ))}
        <path d="M-50 150 C 400 -50, 900 450, 1650 80" opacity=".35" />
      </svg>
      {dots.map((d, i) => (
        <span key={i} className="absolute animate-twinkle rounded-full bg-soft" style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.s, height: d.s, animationDelay: `${d.d}s`, boxShadow: '0 0 8px 2px rgba(233,214,226,.6)' }} />
      ))}
    </div>
  )
}
