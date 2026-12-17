import { useEffect, useRef, useState } from 'react'
import { films, FILTERS, bySlug } from '../data/work'
import { Link } from './router'
import { Film, Marks, Pic } from './parts'
import Stage from './Stage'
import Contact from './ContactForm'

const ORDER = [
  'nanis-chutney', 'ivg-homepage', 'merch-collective', 'ivg-bespoke', 'br01-customs', 'viosimos',
  'kyoto-drifts', 'jmojo', 'herman-co', 'smart-max', 'ivg-pro', 'ivg-aromas',
].map(bySlug)

/* Every project as a line of type. The line in the middle of the screen (or under
   the pointer, or in focus) lights up and shows its picture alongside. */
function Work() {
  const [filter, setFilter] = useState('All')
  const [lit, setLit] = useState(ORDER[0].slug)
  const list = useRef(null)
  const shown = filter === 'All' ? ORDER : ORDER.filter((p) => p.tags.includes(filter))
  const now = shown.some((p) => p.slug === lit) ? lit : shown[0].slug

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setLit(e.target.dataset.slug)),
      { rootMargin: '-46% 0px -46% 0px' },
    )
    list.current.querySelectorAll('li[data-slug]').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [filter])

  return (
    <section className="work" id="work" tabIndex={-1}>
      <div className="work__head">
        <h2>All projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>
      </div>
      <div className="work__body">
        <ul className="lines" ref={list}>
          {shown.map((p) => (
            <li key={p.slug} data-slug={p.slug} data-lit={now === p.slug || undefined}>
              <Link
                to={`/work/${p.slug}`}
                onPointerEnter={() => setLit(p.slug)}
                onFocus={() => setLit(p.slug)}
              >
                <span className="lines__pic">
                  <Pic slug={p.slug} {...p.card} alt="" sizes="100vw" />
                </span>
                <span className="lines__title">{p.title}</span>
                <span className="lines__note">
                  <span>{p.outcome}</span>
                  <span>{p.tags.join(', ')}</span>
                </span>
              </Link>
            </li>
          ))}
          {(filter === 'All' || filter === 'Game UI') && (
            <li className="lines__next">
              <p className="lines__title">More game UI on the way</p>
              <p>
                I’m designing the interface for an original game under my own label, Skeptic by
                Design. Screens will land here as they are ready.
              </p>
            </li>
          )}
        </ul>
        <div className="work__view card" aria-hidden="true">
          {ORDER.map((p) => (
            <div key={p.slug} data-lit={now === p.slug || undefined}>
              <Pic slug={p.slug} {...p.card} alt="" sizes="50vw" />
            </div>
          ))}
          <Marks />
        </div>
      </div>
    </section>
  )
}

function Motion() {
  return (
    <section className="motion" id="motion" tabIndex={-1}>
      <div className="motion__head">
        <h2>Motion and 3D</h2>
        <p>
          At IVG I led the move to Cinema 4D and trained three designers. Together we built a 3D
          product library that replaced stock photography across all markets.
        </p>
      </div>
      <Film film={films['ivg-bespoke']} wide />
      <div className="motion__pair">
        <Film film={films['ivg-homepage']} />
        <Film film={films.viosimos} />
      </div>
    </section>
  )
}

const JOBS = [
  ['June 2024 to present', 'Senior Visual Designer (Brand and UI)', 'IVG, Manchester'],
  ['June 2023 to March 2024', 'Lead Designer (Web and Brand)', 'Red Ox Fashion, Manchester'],
  ['August 2021 to May 2023', 'UI/UX and Visual Designer', 'Viosimos United, Edinburgh'],
  ['January 2020 to August 2021', 'Freelance Brand and Product Designer', 'Mumbai and UK'],
  ['January 2019 to December 2020', 'Content Designer (volunteer)', 'ELREC, Edinburgh'],
]

const SCHOOLS = [
  ['2020 to 2022', 'MFA Interactive Arts and Experience Design', 'Edinburgh Napier University'],
  ['2018 to 2019', 'MFA Business Management', 'Manchester Metropolitan University'],
  ['2013 to 2017', 'BDes Communication Design', 'NIFT Mumbai'],
]

const Rows = ({ rows }) => (
  <ul className="rows">
    {rows.map(([when, what, where]) => (
      <li key={what}>
        <span className="rows__when">{when}</span>
        <strong>{what}</strong>
        <span>{where}</span>
      </li>
    ))}
  </ul>
)

/* Large statement that lights up word by word as it is read */
function Lead({ children }) {
  const ref = useRef(null)
  const words = children.split(/\s+/)
  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return el.style.setProperty('--read', words.length)
    let raf = 0
    const set = () => {
      raf = 0
      const b = el.getBoundingClientRect()
      const t = (window.innerHeight * 0.88 - b.top) / (window.innerHeight * 0.42 + b.height)
      el.style.setProperty('--read', (Math.min(1, Math.max(0, t)) * (words.length + 3)).toFixed(2))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(set) }
    set()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [words.length])
  return (
    <p className="about__lead" ref={ref}>
      {words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}
    </p>
  )
}

function About() {
  return (
    <section className="about" id="about" tabIndex={-1}>
      <div className="about__bio">
        <h2>About</h2>
        <Lead>
          I’m a senior visual designer with 7+ years in brand and UI. I like work that has to survive
          the real world: a pack on a crowded shelf, a homepage that has to sell, a logo on the side
          of a bus.
        </Lead>
        <p>
          At IVG I’m leading the UI overhaul of the company’s websites, with a Figma design system of
          8+ page templates and 60+ responsive components. I also coach junior designers and art
          workers.
        </p>
      </div>
      <div className="about__jobs">
        <h3>Experience</h3>
        <Rows rows={JOBS} />
      </div>
      <div className="about__edu">
        <h3>Education</h3>
        <Rows rows={SCHOOLS} />
        <h3>Training and recognition</h3>
        <Rows
          rows={[
            ['2023', 'UI/UX for Gaming, ELVTR', 'Led by Ariel Mallo, Principal UI Artist at Frontier Developments'],
            ['NIFT', '2nd prize for photography and design', 'Across all NIFT campuses'],
          ]}
        />
      </div>
      <div className="about__tools">
        <h3>Tools I use</h3>
        <dl>
          <div><dt>Brand and packaging</dt><dd>Illustrator, Photoshop, InDesign, Procreate</dd></div>
          <div><dt>UI</dt><dd>Figma, FigJam, Miro</dd></div>
          <div><dt>Motion and 3D</dt><dd>Cinema 4D, Blender, After Effects, Premiere Pro</dd></div>
          <div><dt>AI in the workflow</dt><dd>Firefly, Midjourney, Claude Code</dd></div>
          <div><dt>Languages</dt><dd>English and Hindi</dd></div>
        </dl>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main id="main">
      <Stage />
      <Work />
      <Motion />
      <About />
      <Contact />
    </main>
  )
}
