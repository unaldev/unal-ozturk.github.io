import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/host-grotesk'
import '@fontsource/caveat/500.css'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>

// On the live site the page arrives with its HTML inside (see prerender.js) and React takes it over.
// With `npm run dev` it arrives empty and React draws it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
