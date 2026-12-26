import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** The whole page as HTML. Used by prerender.js while the site is being built. */
export const render = () => renderToString(<StrictMode><App /></StrictMode>)
