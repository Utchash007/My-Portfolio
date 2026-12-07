import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const indexHtmlPath = path.join(root, 'dist', 'index.html')
const ssrOutputDir = path.join(root, 'dist-ssr')

const PLACEHOLDER = '<!--app-html-->'

const template = fs.readFileSync(indexHtmlPath, 'utf-8')
if (!template.includes(PLACEHOLDER)) {
  throw new Error(
    `Could not find ${PLACEHOLDER} in dist/index.html. Did the build template change?`,
  )
}

const { render } = await import(
  pathToFileURL(path.join(ssrOutputDir, 'entry-server.js')).href
)
const appHtml = render()

fs.writeFileSync(indexHtmlPath, template.replace(PLACEHOLDER, appHtml), 'utf-8')

// The SSR bundle is only needed for this step; keep the deploy output clean.
fs.rmSync(ssrOutputDir, { recursive: true, force: true })

console.log(
  `Pre-rendered homepage: injected ${appHtml.length.toLocaleString()} characters of HTML into dist/index.html`,
)
