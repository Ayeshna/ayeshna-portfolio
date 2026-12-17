import { useEffect, useRef, useState } from 'react'
import { bySlug } from '../data/work'
import { Link } from './router'
import { Pic } from './parts'
import Light from './Light'

/* The landing. A small window of work sits beside the portrait. Scrolling opens
   the window to the full screen, then moves through one project at a time. */
const REEL = [
  { slug: 'nanis-chutney', img: 'pouches', alt: "Three Nani's Chutney pouches in orange and green" },
  { slug: 'ivg-homepage', img: 'laptop', alt: 'IVG homepage on a laptop against a yellow wall' },
  { slug: 'merch-collective', img: 'powerbank-range', alt: 'Four IVG power banks in front of their boxes', pos: '50% 90%' },
  { slug: 'ivg-bespoke', img: 'bus', alt: 'Red London bus with an IVG side panel' },
  { slug: 'viosimos', img: 'screens', alt: 'Viosimos United website screens' },
]
const OPEN = 1 // screens of scroll to open the window
const HOLD = 0.35 // pause on the first project
const STEP = 1.05 // screens per project after that
const LENGTH = OPEN + HOLD + (REEL.length - 1) * STEP + 0.25

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Stage() {
  const root = useRef(null)
  const [looking, setLooking] = useState(false)
  const [calm] = useState(still)

  useEffect(() => {
    const el = root.current
    const win = el.querySelector('.reel')
    const spot = el.querySelector('.stage__spot')
    const slides = [...el.querySelectorAll('.slide')]
    const bars = [...el.querySelectorAll('.reel__bars i')]
    if (calm) return

    let raf = 0
    let at = -1
    let rect
    let cycle = 0
    let idle = 0
    const measure = () => {
      const s = spot.getBoundingClientRect()
      const b = spot.closest('.stage__pin').getBoundingClientRect()
      rect = { x: s.left - b.left, y: s.top - b.top, w: s.width, h: s.height, W: b.width, H: b.height }
    }
    const goal = () => clamp(-el.getBoundingClientRect().top / window.innerHeight, 0, LENGTH)

    const render = () => {
      const o = ease(clamp(at / OPEN))
      win.style.width = `${rect.w + (rect.W - rect.w) * o}px`
      win.style.height = `${rect.h + (rect.H - rect.h) * o}px`
      win.style.transform = `translate3d(${rect.x * (1 - o)}px, ${rect.y * (1 - o)}px, 0)`
      el.style.setProperty('--o', o.toFixed(4))
      el.style.setProperty('--words', clamp((at / OPEN - 0.78) / 0.22).toFixed(3))
      el.toggleAttribute('data-open', o > 0.98)
      const reel = Math.max((at - OPEN - HOLD) / STEP, 0)
      const pos = at < OPEN ? idle : reel
      let now = 0
      slides.forEach((s, i) => {
        /* each project wipes up over the last, then holds */
        const t = i === 0 ? 1 : ease(clamp((pos - (i - 1)) / 0.72))
        const next = i + 1 < slides.length ? ease(clamp((pos - i) / 0.72)) : 0
        s.style.clipPath = `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0)`
        s.style.visibility = t > 0 && next < 1 ? 'visible' : 'hidden'
        s.style.setProperty('--y', `${((1 - t) * 16 - next * 9).toFixed(2)}%`)
        s.style.setProperty('--dim', (next * 0.6).toFixed(3))
        s.style.setProperty('--t', clamp((t - 0.7) / 0.3).toFixed(3))
        if (t > 0.5) now = i
      })
      bars.forEach((b, i) => b.style.setProperty('--f', i < now ? 1 : i === now ? clamp(pos - now + 0.3, 0.3, 1).toFixed(3) : 0))
      slides.forEach((s, i) => { s.inert = !(o > 0.98 && i === now) })
    }
    const tick = () => {
      const g = goal()
      const d = g - at
      at = Math.abs(d) < 0.0008 ? g : at + d * 0.13
      if (at > 0.02 && idle) idle = idle > 0.01 ? idle * 0.84 : 0
      render()
      raf = at !== g || (at > 0.02 && idle) ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const resize = () => { measure(); at = goal(); render() }

    /* the small window plays through the projects once, then rests */
    const play = () => {
      let to = 1
      let from = 0
      let start = performance.now() + 1500
      const run = (ms) => {
        if (at > 0.02) return
        const t = clamp((ms - start) / 900)
        idle = from + t * (to - from)
        render()
        if (t === 1) {
          from = to
          to += 1
          start = ms + 1500
          if (to === REEL.length) {
            /* settle back on the first project */
            cycle = window.setTimeout(() => {
              const s0 = performance.now()
              const i0 = idle
              const back = (n) => {
                if (at > 0.02) return
                idle = i0 * (1 - ease(clamp((n - s0) / 1100)))
                render()
                if (idle > 0) cycle2 = requestAnimationFrame(back)
              }
              cycle2 = requestAnimationFrame(back)
            }, 1500)
            return
          }
        }
        cycle2 = requestAnimationFrame(run)
      }
      cycle2 = requestAnimationFrame(run)
    }
    let cycle2 = 0

    measure()
    at = goal()
    render()
    el.dataset.ready = ''
    if (at < 0.02) play()
    document.fonts?.ready.then(resize)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(cycle2)
      window.clearTimeout(cycle)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', resize)
    }
  }, [calm])

  /* after a moment, the portrait turns to look at the work */
  useEffect(() => {
    const t = window.setTimeout(() => setLooking(true), 2200)
    return () => window.clearTimeout(t)
  }, [])

  const open = () => {
    const el = root.current
    if (calm) document.getElementById('work')?.scrollIntoView()
    else window.scrollTo({ top: el.offsetTop + window.innerHeight * (OPEN + 0.12), behavior: 'smooth' })
  }

  return (
    <section
      ref={root}
      className={`stage${calm ? ' stage--calm' : ''}`}
      style={{ '--len': LENGTH + 1 }}
      aria-label="Introduction"
    >
      <div className="stage__pin">
        <Light />
        <div className="stage__guides" aria-hidden="true" />
        <div className="stage__me" data-look={looking ? 'work' : 'you'} aria-hidden="true">
          <img src="/assets/work/about/ash-front.webp" width="618" height="1470" alt="" fetchpriority="high" />
          <img src="/assets/work/about/ash-side.webp" width="618" height="1470" alt="" />
        </div>
        <h1 className="stage__name" aria-label="Ayeshna Vinayak">
          <span aria-hidden="true"><b>Ayeshna</b></span>{' '}
          <span aria-hidden="true"><b>Vinayak</b></span>
        </h1>
        <div className="stage__say">
          <p className="stage__line">
            I design brands, packaging and interfaces, <span>and carry them into motion and 3D.</span>
          </p>
          <p className="stage__role">Senior Visual Designer, Brand and UI. Manchester, open to relocation.</p>
        </div>
        <div className="stage__spot" onPointerEnter={() => setLooking(true)}>
          <button type="button" className="stage__open" onClick={open}>
            <span>Open the work</span>
          </button>
        </div>
        <div className="reel">
          {REEL.map((r, i) => {
            const p = bySlug(r.slug)
            return (
              <article className="slide" key={r.slug}>
                <Pic slug={r.slug} img={r.img} alt={r.alt} pos={r.pos} eager={i < 2} sizes="100vw" />
                <div className="slide__text">
                  <p className="slide__tags">{p.tags.join(', ')}</p>
                  <h2>{p.title}</h2>
                  <p className="slide__outcome">{p.outcome}</p>
                  <Link to={`/work/${r.slug}`} className="btn" aria-label={`View ${p.title}`}>View project</Link>
                </div>
              </article>
            )
          })}
          <div className="reel__bars" aria-hidden="true">{REEL.map((r) => <i key={r.slug} />)}</div>
          <i className="marks" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
