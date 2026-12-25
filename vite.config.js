import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' lets the same build work on GitHub Pages (any repo name) and on Vercel.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
