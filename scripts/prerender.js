// Runs after `vite build`. Writes one HTML file per route with its own meta tags and
// readable text (for crawlers that do not run JavaScript), plus sitemap.xml and llms.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { allProducts, getProductsByCategory } from '../src/data/products.js'
import {
  SITE_URL, SITE_NAME, DEFAULT_IMAGE, pages, organizationJsonLd,
  productPath, productTitle, productMetaTitle, fullTitle, productImage, productDescription, productJsonLd,
} from '../src/data/seo.js'
import { legal } from '../src/data/legal.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const jsonLd = (data, attr = '') =>
  `<script type="application/ld+json"${attr}>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
const link = (href, text) => `<li><a href="${href}">${esc(text)}</a></li>`
const list = (items) => `<ul>${items.join('')}</ul>`

const nav = list(Object.entries(pages).map(([path, page]) => link(path, page.heading)))
const productLinks = (products) => list(products.map((p) => link(productPath(p), productTitle(p))))

const productBody = (p) => [
  `<p>${esc(p.description)}</p>`,
  `<p>Price: ${esc(p.price)} per piece</p>`,
  list([...(p.specs || []), ...(p.details || [])].map((d) => `<li>${esc(d.label)}: ${esc(d.value)}</li>`)),
].join('')

const render = ({ path, title, heading, description, image = DEFAULT_IMAGE, body = '', data }) => {
  const pageTitle = fullTitle(title)
  const url = `${SITE_URL}${path}`
  // Tags marked data-prerender are removed by src/main.jsx, then React adds its own.
  const head = [
    `<title data-prerender>${esc(pageTitle)}</title>`,
    `<meta data-prerender name="description" content="${esc(description)}" />`,
    `<link data-prerender rel="canonical" href="${url}" />`,
    ...Object.entries({ type: 'website', title: pageTitle, description, url, image, site_name: SITE_NAME })
      .map(([k, v]) => `<meta data-prerender property="og:${k}" content="${esc(v)}" />`),
    `<meta data-prerender name="twitter:card" content="summary_large_image" />`,
    `<script data-prerender>document.documentElement.classList.add('js')</script>`,
    `<style data-prerender>.js #root > main { visibility: hidden; min-height: 100vh }</style>`,
    jsonLd(organizationJsonLd),
    data ? jsonLd(data, ' data-prerender') : '',
  ].join('\n    ')
  const content = `<main style="max-width:48rem;margin:0 auto;padding:2rem 1rem"><h1>${esc(heading)}</h1><p>${esc(description)}</p>${body}<nav>${nav}</nav></main>`

  return template
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
}

const legalBody = (sections) => sections
  .map(({ heading, text }) => `<h2>${esc(heading)}</h2>${text.map((t) => `<p>${esc(t)}</p>`).join('')}`)
  .join('')

const routes = [
  ...Object.entries(pages).map(([path, page]) => ({
    ...page,
    path,
    body: legal[path] ? legalBody(legal[path])
      : page.category ? productLinks(getProductsByCategory(page.category))
      : path === '/' || path === '/catalogue' ? productLinks(allProducts) : '',
  })),
  ...allProducts.map((p) => ({
    path: productPath(p),
    title: productMetaTitle(p),
    heading: productTitle(p),
    description: productDescription(p),
    image: productImage(p),
    body: productBody(p),
    data: productJsonLd(p),
  })),
]

// `about.html` is what both `vite preview` and Vercel (cleanUrls) serve for /about.
for (const route of routes) {
  const file = join(dist, route.path === '/' ? 'index.html' : `${route.path}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, render(route))
}

// Served with a 404 status for unknown addresses (see vite.config.js; Vercel picks it up by name).
writeFileSync(join(dist, '404.html'), render({
  path: '/404', title: 'Page Not Found', heading: 'Page not found',
  description: 'The page you are looking for does not exist.',
})
  .replace(/\s*<link data-prerender rel="canonical"[^>]*>/, '')
  .replace('</head>', '  <meta data-prerender name="robots" content="noindex" />\n  </head>'))

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join('\n')}
</urlset>
`)

const mdLink = (path, text, note) => `- [${text}](${SITE_URL}${path}): ${note}`
writeFileSync(join(dist, 'llms.txt'), `# Hreedrak Bioscience Private Limited

> ${pages['/'].description}

Email: ${organizationJsonLd.email}
Phone: ${organizationJsonLd.telephone}
Address: ${Object.values(organizationJsonLd.address).slice(1).join(', ')}

## Pages
${Object.entries(pages).map(([path, p]) => mdLink(path, p.heading, p.description)).join('\n')}

## Products
${allProducts.map((p) => mdLink(productPath(p), productTitle(p), p.description)).join('\n')}
`)

console.log(`Prerendered ${routes.length} pages, sitemap.xml and llms.txt`)
