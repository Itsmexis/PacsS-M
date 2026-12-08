import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// base relative : le site marche sur GitHub Pages, Netlify, Vercel… sans config
export default defineConfig({
  plugins: [react(), imagetools()],
  base: './',
})
