import { work, films } from '../data/work'
import { Link } from './router'
import { Film, Marks, Pic } from './parts'
import sizes from '../data/imageSizes.json'

/* Same template for every project:
   key image and details, background, problem, process, result, next project */

/* Rows of images share one height: each takes width in proportion to its shape */
const ratio = (slug, img) => {
  const [w, h] = sizes[slug][img]
  return w / h
}

function Gallery({ slug, images, pair }) {
  const rows = []
  if (pair) rows.push(images)
  else {
    let row = []
    let sum = 0
    images.forEach((im) => {
      const r = ratio(slug, im.img)
      if (row.length && sum + r > 3.3) {
        rows.push(row)
        row = []
        sum = 0
      }
      row.push(im)
      sum += r
    })
    if (row.length) rows.push(row)
  }
  return rows.map((row, i) => {
    const total = row.reduce((s, im) => s + ratio(slug, im.img), 0)
    return (
      <div className={`gal${pair ? ' gal--pair' : ''}${total < 1.2 ? ' gal--tall' : ''}`} key={i}>
        {row.map((im) => (
          <figure key={im.img} style={{ '--r': ratio(slug, im.img) }}>
            <Pic slug={slug} {...im} sizes="(max-width: 720px) 100vw, 60vw" />
            {im.cap && <figcaption>{im.cap}</figcaption>}
          </figure>
        ))}
      </div>
    )
  })
}

export default function CaseStudy({ p }) {
  const next = work[(work.indexOf(p) + 1) % work.length]
  return (
    <main id="main" className="case">
      <div className="case__top">
        <div className="case__key">
          <Pic slug={p.slug} {...p.key} eager sizes="(max-width: 900px) 100vw, 70vw" />
        </div>
        <aside className="case__panel">
          <h1>{p.title}</h1>
          <p className="case__outcome">{p.outcome}</p>
          <dl>
            {Object.entries(p.details).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v.href ? <a href={v.href} target="_blank" rel="noreferrer">{v.label}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="case__brief">
        <section><h2>Background</h2><p>{p.background}</p></section>
        <section><h2>Problem</h2><p>{p.problem}</p></section>
      </div>

      {p.film && <Film film={films[p.film]} wide />}

      <section className="case__process">
        <h2>Process</h2>
        {p.process.map((s) => (
          <div className="step" key={s.title}>
            <div className="step__text">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="step__pics">
              <Gallery slug={p.slug} images={s.images} pair={s.pair} />
            </div>
          </div>
        ))}
      </section>

      <section className="case__result">
        <h2>Result</h2>
        <div>
          {p.result.numbers.length > 0 && (
            <ul className="nums">
              {p.result.numbers.map(([n, t]) => (
                <li key={t}><strong>{n}</strong><span>{t}</span></li>
              ))}
            </ul>
          )}
          <p>{p.result.text}</p>
        </div>
      </section>

      <Link to={`/work/${next.slug}`} className="card case__next">
        <span className="case__nextpic"><Pic slug={next.slug} {...next.card} sizes="(max-width: 720px) 100vw, 40vw" /></span>
        <span className="case__nexttext">
          <span>Next project</span>
          <strong>{next.title}</strong>
        </span>
        <Marks />
      </Link>
    </main>
  )
}
