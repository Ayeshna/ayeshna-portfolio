/* Runs after `vite build`. Gives every project its own HTML file, so links open
   directly and share previews show the right title and picture. Adds a 404 page. */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { work } from '../src/data/work.js'

const SITE = 'https://www.ayeshnavinayak.com'
const base = await readFile('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page({ title, desc, path, image, robots }) {
  const set = (html, re, value) => {
    if (!re.test(html)) throw new Error(`pages.mjs: no match for ${re}`)
    return html.replace(re, (_, a, b) => a + esc(value) + b)
  }
  let h = base
  h = set(h, /(<title>)[^<]*(<\/title>)/, title)
  for (const k of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
    h = set(h, new RegExp(`(<meta ${k} content=")[^"]*(")`), desc)
  for (const k of ['property="og:title"', 'name="twitter:title"', 'property="og:image:alt"'])
    h = set(h, new RegExp(`(<meta ${k} content=")[^"]*(")`), title)
  for (const k of ['property="og:image"', 'name="twitter:image"'])
    h = set(h, new RegExp(`(<meta ${k} content=")[^"]*(")`), SITE + image)
  h = set(h, /(<meta property="og:url" content=")[^"]*(")/, SITE + path)
  h = set(h, /(<link rel="canonical" href=")[^"]*(")/, SITE + path)
  if (robots) h = h.replace('</head>', `  <meta name="robots" content="${robots}" />\n  </head>`)
  return h
}

for (const p of work) {
  await mkdir(`dist/work/${p.slug}`, { recursive: true })
  await writeFile(
    `dist/work/${p.slug}/index.html`,
    page({
      title: `${p.title} by Ayeshna Vinayak`,
      desc: `${p.details.Type}. ${p.outcome}`,
      path: `/work/${p.slug}`,
      image: `/assets/work/og/${p.slug}.jpg`,
    }),
  )
}

await writeFile(
  'dist/404.html',
  page({
    title: 'Page not found, Ayeshna Vinayak',
    desc: 'All the projects are on the home page.',
    path: '/',
    image: '/assets/work/og/home.jpg',
    robots: 'noindex',
  }),
)

const urls = ['/', ...work.map((p) => `/work/${p.slug}`)]
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
console.log(`pages.mjs: ${work.length} project pages, 404 and sitemap written`)
