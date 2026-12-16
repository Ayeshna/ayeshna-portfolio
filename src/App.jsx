import { useEffect, useRef } from 'react'
import { bySlug } from './data/work'
import { useRoute, Link } from './site/router'
import { Footer, Nav } from './site/parts'
import Home from './site/Home'
import CaseStudy from './site/CaseStudy'
import './site/site.css'

const HOME_TITLE = 'Ayeshna Vinayak, Senior Visual Designer, Brand and UI'

function NotFound() {
  return (
    <main id="main" className="lost">
      <h1>That page is not here</h1>
      <p>The address may have changed. All the projects are on the home page.</p>
      <Link to="/#work" className="btn">See the work</Link>
    </main>
  )
}

export default function App() {
  const { path, key } = useRoute()
  const slug = path.match(/^\/work\/([^/]+)$/)?.[1]
  const project = slug && bySlug(slug)
  const home = path === '/'
  const first = useRef(true)

  useEffect(() => {
    document.title = project ? `${project.title} by Ayeshna Vinayak` : home ? HOME_TITLE : 'Page not found, Ayeshna Vinayak'
    /* after moving between pages, put keyboard and screen reader users at the new heading */
    if (!first.current && !home) {
      const h = document.querySelector('main h1')
      h?.setAttribute('tabindex', '-1')
      h?.focus({ preventScroll: true })
    }
    first.current = false
  }, [path, project, home, key])

  return (
    <>
      <Nav home={home} />
      {project ? <CaseStudy key={slug} p={project} /> : home ? <Home /> : <NotFound />}
      <Footer />
    </>
  )
}
