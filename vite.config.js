import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relative : le site marche sur GitHub Pages, Netlify, Vercel… sans config
export default defineConfig({
  plugins: [react()],
  base: './',
})
