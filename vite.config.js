import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base so the built site works from any path — a domain root,
  // a Netlify/Vercel deploy, or a GitHub Pages project subfolder — with no rebuild.
  base: './',
  server: {
    open: true,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
})
