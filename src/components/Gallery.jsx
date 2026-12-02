import { useCallback, useEffect, useRef, useState } from 'react'
import { X, ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { categories, projects } from '../data'
import { Reveal } from './Shared'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const closeRef = useRef(null)
  const list = cat === 'All' ? projects : projects.filter((p) => p.category === cat)
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)
  const step = useCallback((d) => setOpen((i) => (i + d + list.length) % list.length), [list.length])

  useEffect(() => {
    if (open === null) return
    const key = (e) => { if (e.key === 'Escape') setOpen(null); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1) }
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  }, [open === null, step])

  const item = open !== null ? list[open] : null
  return (
    <section className="sec !pt-10 bg-burgundy">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-white/15" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button key={c} aria-pressed={cat === c} onClick={() => { setCat(c); setOpen(null) }}
              className={`label -mb-px border-b-2 pb-4 pt-2 transition ${cat === c ? 'border-accent text-white' : 'border-transparent text-white/60 hover:text-white'}`}>
              {c} <sup className="text-accent">{count(c)}</sup>
            </button>
          ))}
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {list.map((p, i) => (
            <Reveal key={p.src}>
              <button onClick={() => setOpen(i)} aria-label={`View project: ${p.title}`} className="group mb-8 block w-full break-inside-avoid text-left">
                <span className="relative block overflow-hidden border-2 border-white/15 bg-plum transition group-hover:border-accent">
                  <img src={p.src} alt={p.title} loading="lazy" className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute bottom-0 right-0 grid h-11 w-11 translate-y-full place-items-center bg-soft text-ink transition duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0"><Plus size={20} /></span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4"><span className="font-medium leading-snug">{p.title}</span><span className="label shrink-0 text-[10px] text-accent">{p.category}</span></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {item && (
        <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[80] grid bg-ink lg:grid-cols-[1fr_340px]" onClick={() => setOpen(null)}>
          <div className="flex min-h-0 items-center justify-center p-4 pt-20 lg:p-10">
            <img src={item.src} alt={item.title} onClick={(e) => e.stopPropagation()} className="max-h-[68vh] w-auto max-w-full border-2 border-white/15 lg:max-h-[88vh]" />
          </div>
          <aside onClick={(e) => e.stopPropagation()} className="flex flex-col justify-between gap-6 border-t border-white/15 bg-plum p-6 lg:border-l lg:border-t-0 lg:p-8 lg:pt-24">
            <div>
              <p className="label text-accent">{item.category}</p>
              <h2 className="mt-3 font-display text-4xl leading-none tracking-wide">{item.title}</h2>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl tracking-wide">{String(open + 1).padStart(2, '0')} <span className="text-accent">/ {String(list.length).padStart(2, '0')}</span></span>
              <div className="flex gap-3">
                <button onClick={() => step(-1)} aria-label="Previous project" className="grid h-12 w-12 place-items-center border-2 border-soft/50 hover:bg-soft hover:text-ink"><ArrowLeft size={18} /></button>
                <button onClick={() => step(1)} aria-label="Next project" className="grid h-12 w-12 place-items-center border-2 border-soft/50 hover:bg-soft hover:text-ink"><ArrowRight size={18} /></button>
              </div>
            </div>
          </aside>
          <button ref={closeRef} onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center border-2 border-soft bg-ink hover:bg-soft hover:text-ink"><X size={20} /></button>
        </div>
      )}
    </section>
  )
}
