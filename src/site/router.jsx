import { useEffect, useState } from 'react'

/* Tiny history router: the site only has the home page and /work/<slug> */

const EVT = 'site:navigate'

export function navigate(to) {
  const url = new URL(to, window.location.href)
  window.history.replaceState({ ...window.history.state, y: window.scrollY }, '')
  window.history.pushState({ y: 0 }, '', url)
  window.dispatchEvent(new Event(EVT))
}

const read = () => ({
  path: window.location.pathname.replace(/\/+$/, '') || '/',
  hash: window.location.hash.slice(1),
})

export function useRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const onNav = () => setRoute({ ...read(), key: Math.random(), y: 0 })
    const onPop = (e) => setRoute({ ...read(), key: Math.random(), y: e.state?.y ?? 0, back: true })
    const remember = () =>
      window.history.replaceState({ ...window.history.state, y: window.scrollY }, '')
    window.addEventListener(EVT, onNav)
    window.addEventListener('popstate', onPop)
    window.addEventListener('pagehide', remember)
    return () => {
      window.removeEventListener(EVT, onNav)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('pagehide', remember)
    }
  }, [])

  useEffect(() => {
    if (route.back) {
      window.scrollTo({ top: route.y, behavior: 'instant' })
      return
    }
    if (route.hash) {
      document.getElementById(route.hash)?.scrollIntoView()
    } else {
      const saved = route.key ? 0 : window.history.state?.y ?? 0
      window.scrollTo({ top: saved, behavior: 'instant' })
    }
  }, [route])

  return route
}

export function Link({ to, onClick, children, ...rest }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
