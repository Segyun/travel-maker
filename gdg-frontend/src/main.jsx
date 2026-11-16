import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// iOS Safari's browser bars make 100vh taller than the actually visible area.
// Keep a CSS variable in sync so bottom actions stay inside the visible viewport.
const syncViewportHeight = () => {
  const viewportHeight = window.visualViewport?.height ?? window.innerHeight
  const viewportWidth = window.visualViewport?.width ?? window.innerWidth
  const appScale = Math.min(viewportWidth / 393, viewportHeight / 852, 1)

  document.documentElement.style.setProperty('--app-height', `${viewportHeight}px`)
  document.documentElement.style.setProperty('--app-scale', appScale)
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
