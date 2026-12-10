import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Content-Security-Policy for the production build: the storefront loads only its own files.
// No inline scripts or styles, no third-party scripts, fonts or trackers, no network calls yet.
// When the API arrives, its exact origin gets added to connect-src (never a wildcard).
// Dev server is left alone because hot reload needs inline scripts.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const securityMeta = {
  name: 'mercados-security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head' },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the build works at rocky-recon.github.io/MercadosMarket/.
  base: './',
  plugins: [react(), securityMeta],
})
