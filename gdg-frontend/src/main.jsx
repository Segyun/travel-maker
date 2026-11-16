import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// iOS Safari's browser bars make 100vh taller than the actually visible area.
// Keep a CSS variable in sync so bottom actions stay inside the visible viewport.
const syncViewportHeight = () => {
  const viewportHeight = window.visualViewport?.height ?? window.innerHeight

  document.documentElement.style.setProperty('--app-height', `${viewportHeight}px`)
}

syncViewportHeight()
window.addEventListener('resize', syncViewportHeight)
window.addEventListener('orientationchange', syncViewportHeight)
window.visualViewport?.addEventListener('resize', syncViewportHeight)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
