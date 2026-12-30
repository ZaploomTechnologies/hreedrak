import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// Sent by `vite preview` (production server). Keep vercel.json in step.
const securityHeaders = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; upgrade-insecure-requests",
}

// Files in /assets have a content hash in their name, so they can be cached for a year.
const cacheAssets = {
  name: 'cache-hashed-assets',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url.startsWith('/assets/')) {
        const writeHead = res.writeHead
        res.writeHead = function (status, ...args) {
          if (status === 200 || status === 304) {
            const headers = args.find((a) => typeof a === 'object')
            const value = 'public, max-age=31536000, immutable'
            if (headers) headers['Cache-Control'] = value
            res.setHeader('Cache-Control', value)
          }
          return writeHead.call(this, status, ...args)
        }
      }
      next()
    })
  },
}

// Addresses with no file in dist get the 404 page and a real 404 status,
// instead of vite preview's default of answering 200 with the home page.
const dist = fileURLToPath(new URL('./dist', import.meta.url))
const isFile = (path) => existsSync(path) && statSync(path).isFile()
const notFound = {
  name: 'not-found-status',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      let path
      try {
        path = decodeURIComponent(req.url.split('?')[0]).replace(/\/+$/, '')
      } catch {
        path = '/404-bad-address'
      }
      const file = join(dist, path)
      if (!path || isFile(file) || isFile(`${file}.html`)) return next()
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      for (const [name, value] of Object.entries(securityHeaders)) res.setHeader(name, value)
      res.end(readFileSync(join(dist, '404.html')))
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    cacheAssets,
    notFound,
  ],
  // Preview serves ./dist — run `npm run build` first.
  // Port: set PORT in ecosystem.config.cjs (PM2); local `npm run preview` defaults via fallback below.
  preview: {
    host: true,
    headers: securityHeaders,
    port: Number(process.env.PORT) || 4051,
    strictPort: true,
    // Required when accessed via real domain through Nginx (Host header check).
    allowedHosts: ['hreedrak.com', 'www.hreedrak.com'],
  },
})
