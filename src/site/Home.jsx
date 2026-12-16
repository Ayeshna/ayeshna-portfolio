import { useState } from 'react'
import { work, films, FILTERS, bySlug } from '../data/work'
import { Link } from './router'
import { Film, LoopFilm, Marks, Pic } from './parts'
import Contact from './ContactForm'

function HeroCell({ slug, area, kind, children }) {
  const p = bySlug(slug)
  return (
    <Link to={`/work/${slug}`} className={`card hero__cell hero__cell--${area}`}>
      {children}
      <span className="chip chip--tl">{kind}</span>
      <span className="chip chip--bl">{p.title}</span>
      <Marks />
    </Link>
  )
}

function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__grid">
        <div className="hero__intro">
          <p className="hero__role">
            <strong>Senior Visual Designer, Brand and UI</strong>
            Manchester, open to relocation
          </p>
          <p className="hero__line">
            I design brands, packaging and interfaces, and carry them into motion and 3D.
          </p>
          <div className="hero__actions">
            <Link to="/#work" className="btn">See the work</Link>
          </div>
        </div>
        <HeroCell slug="nanis-chutney" area="a" kind="Packaging">
          <Pic slug="nanis-chutney" img="pouches" alt="Three Nani's Chutney pouches in orange and green" eager sizes="(max-width: 720px) 130vw, 65vw" />
        </HeroCell>
        <HeroCell slug="merch-collective" area="b" kind="Packaging">
          <Pic slug="merch-collective" img="powerbank-boxes" alt="Green IVG power bank boxes" eager sizes="(max-width: 720px) 60vw, 45vw" />
        </HeroCell>
        <HeroCell slug="ivg-homepage" area="c" kind="UI">
          <LoopFilm film={films['ivg-homepage']} label="IVG homepage scrolling on a laptop" />
        </HeroCell>
        <HeroCell slug="ivg-bespoke" area="d" kind="Campaign">
          <Pic slug="ivg-bespoke" img="bus" alt="Red London bus with an IVG side panel" eager sizes="(max-width: 720px) 60vw, 45vw" />
        </HeroCell>
      </div>
      <h1 className="hero__name">Ayeshna Vinayak</h1>
    </section>
  )
}

/* Column spans for the full index. Filtered views use an even grid. */
const SPANS = [7, 5, 5, 7, 4, 4, 4, 7, 5, 3, 3, 3, 3]
const ORDER = [
  'nanis-chutney', 'merch-collective', 'ivg-bespoke', 'ivg-homepage', 'br01-customs', 'jmojo',
  'viosimos', 'kyoto-drifts', null, 'herman-co', 'smart-max', 'ivg-pro', 'ivg-aromas',
]

function ProjectCard({ p, span }) {
  return (
    <li className="item" style={{ '--span': span }}>
      <Link to={`/work/${p.slug}`} className="card item__link">
        <span className="item__pic">
          <Pic slug={p.slug} {...p.card} sizes={`(max-width: 720px) 100vw, ${Math.round((span / 12) * 100)}vw`} />
          <Marks />
        </span>
        <span className="item__text">
          <span className="item__title">{p.title}</span>
          <span className="item__outcome">{p.outcome}</span>
          <span className="item__tags">{p.tags.join(', ')}</span>
        </span>
      </Link>
    </li>
  )
}

function Work() {
  const [filter, setFilter] = useState('All')
  const all = filter === 'All'
  const shown = all
    ? ORDER.map((s) => (s ? bySlug(s) : null))
    : work.filter((p) => p.tags.includes(filter))
  return (
    <section className="work" id="work" tabIndex={-1}>
      <div className="work__head">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.filter(Boolean).length} projects shown</p>
      </div>
      <ul className={`index${all ? '' : ' index--even'}`}>
        {shown.map((p, i) =>
          p ? <ProjectCard key={p.slug} p={p} span={all ? SPANS[i] : 4} /> : <NextUp key="next" span={SPANS[i]} />,
        )}
        {filter === 'Game UI' && <NextUp span={4} />}
      </ul>
    </section>
  )
}

function NextUp({ span }) {
  return (
    <li className="item item--next" style={{ '--span': span }}>
      <div>
        <p className="item__title">More game UI on the way</p>
        <p>
          I’m designing the interface for an original game under my own label, Skeptic by Design.
          Screens will land here as they are ready.
        </p>
      </div>
    </li>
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

function About() {
  return (
    <section className="about" id="about" tabIndex={-1}>
      <div className="about__pic">
        <img src="/assets/work/about/portrait.webp" width="900" height="1205" loading="lazy" alt="Stylised portrait of Ayeshna Vinayak in sunglasses and a patterned shirt" />
      </div>
      <div className="about__bio">
        <h2>About</h2>
        <p className="about__lead">
          I’m a senior visual designer with 7+ years in brand and UI. I like work that has to survive
          the real world: a pack on a crowded shelf, a homepage that has to sell, a logo on the side of
          a bus.
        </p>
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
      <Hero />
      <Work />
      <Motion />
      <About />
      <Contact />
    </main>
  )
}
