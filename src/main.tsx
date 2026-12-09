import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');
const pathname = window.location.pathname;
const pagePath = pathname === '/index.html' ? '/' : pathname.replace(/(?:\/|\.html)$/, '') || '/';

createRoot(rootElement).render(
  <StrictMode>
    <App path={pagePath} />
  </StrictMode>,
)
