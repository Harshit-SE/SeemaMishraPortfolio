import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// This file is the single ENTRY POINT of the whole app — the one place
// where React is told "take over this part of the page." Everything else
// we build (Navbar, Hero, About, ...) is just a child of <App />.

// `createRoot` finds the empty <div id="root"></div> in index.html and
// turns it into a React-controlled DOM tree. The `!` after getElementById
// tells TypeScript "trust me, this element exists" (it does — we control
// index.html ourselves).
createRoot(document.getElementById('root')!).render(
  // <StrictMode> doesn't render any visible UI. It's a development-only
  // safety net that intentionally double-invokes some functions (like
  // component bodies and effects) to help us catch bugs — for example,
  // a hook that accidentally has a side effect, or state that isn't
  // reset correctly. It has zero effect on the production build.
  <StrictMode>
    <App />
  </StrictMode>,
)
