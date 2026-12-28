import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { missing, pages } from './src/routes.js'

const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

// Writes dist/about/index.html and so on, so every address works on ordinary hosting with its own title.
// Files are linked relative to each page, so the build runs from any folder.
const onePerPage = {
  name: 'one-html-per-page',
  apply: 'build',
  closeBundle() {
    const html = readFileSync('dist/index.html', 'utf8')
    const fill = (p) => html
      .replace(/<title>.*?<\/title>/, () => `<title>${safe(p.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + safe(p.text))
    for (const p of pages) {
      if (p.path === '/') continue
      mkdirSync(`dist${p.path}`, { recursive: true })
      const up = '../'.repeat(p.path.split('/').length - 1)
      writeFileSync(`dist${p.path}/index.html`, fill(p).replaceAll('"./', `"${up}`))
    }
    writeFileSync('dist/404.html', fill(missing).replaceAll('"./', '"/'))
  },
}

export default defineConfig({ base: './', plugins: [react(), onePerPage] })
