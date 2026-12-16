import { useEffect, useRef, useState } from 'react'
import sizes from '../data/imageSizes.json'
import { filmPoster, filmSrc } from '../data/work'
import { Link } from './router'

export const LINKS = {
  cv: '/Ayeshna_Vinayak_CV_2026.pdf',
  email: 'ayeshna19@icloud.com',
  linkedin: 'https://www.linkedin.com/in/ayeshna-vinayak/',
  behance: 'https://www.behance.net/ayeshna31',
  github: 'https://github.com/Ayeshna',
}

/* Artwork image with intrinsic size, so nothing jumps while loading */
export function Pic({ slug, img, alt, pos, sizes: sz = '(max-width: 720px) 100vw, 50vw', eager }) {
  const [w, h] = sizes[slug]?.[img] ?? []
  const base = `/assets/work/${slug}/${img}`
  return (
    <img
      src={`${base}.webp`}
      srcSet={w > 800 ? `${base}-800.webp 800w, ${base}.webp ${w}w` : undefined}
      sizes={sz}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      style={pos ? { objectPosition: pos } : undefined}
    />
  )
}

/* Crop marks, as on a print sheet. Every card on the site shares this hover. */
export const Marks = () => <i className="marks" aria-hidden="true" />

export function Nav({ home }) {
  return (
    <header className="nav">
      <Link to="/" className="nav__logo" aria-label="Ayeshna Vinayak, home">
        <img src="/assets/work/av-logo-white.webp" alt="" width="40" height="40" />
      </Link>
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to="/#motion" className="nav__wide">Motion</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
      <a className="btn btn--small" href={LINKS.cv} target="_blank" rel="noreferrer">
        {home && <span>Open my&nbsp;</span>}CV
      </a>
    </header>
  )
}

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Silent loop for the first screen. Holds the poster when motion is reduced. */
export function LoopFilm({ film, label }) {
  const ref = useRef(null)
  const [still] = useState(prefersStill)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  if (still) return <img src={filmPoster(film, 900)} alt={label} />
  return (
    <video
      ref={ref}
      src={filmSrc(film, 960)}
      poster={filmPoster(film, 900)}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
    />
  )
}

/* Click to play film with native controls */
export function Film({ film, wide }) {
  const [on, setOn] = useState(false)
  return (
    <figure className={`film${wide ? ' film--wide' : ''}`}>
      <div className="film__frame card">
        {on ? (
          <video src={filmSrc(film, 1600)} poster={filmPoster(film, 1600)} controls autoPlay playsInline />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play ${film.title}`}>
            <img src={filmPoster(film, wide ? 1600 : 900)} alt="" loading="lazy" />
            <span className="film__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 3.5v17l14-8.5z" fill="currentColor" /></svg>
              Play{film.sound ? ' with sound' : ''}
            </span>
          </button>
        )}
        {!on && <Marks />}
      </div>
      <figcaption>
        <h3>{film.title}</h3>
        <p>{film.note}</p>
      </figcaption>
    </figure>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <p>Ayeshna Vinayak. Manchester, open to relocation.</p>
      <p>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={LINKS.behance} target="_blank" rel="noreferrer">Behance</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </footer>
  )
}
