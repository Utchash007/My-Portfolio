import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

/**
 * Server entry used only at build time.
 *
 * The prerender script imports the compiled version of this module and writes
 * the returned markup into `dist/index.html` so search engines and AI crawlers
 * see the homepage content in the first HTML response, before JavaScript runs.
 */
export { site, pageMetadata } from './data/site';

export function render(path = '/'): string {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
}
