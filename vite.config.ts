import { defineConfig } from 'vite'

// Deployed at the root of a custom domain (sarisoma.com) via GitHub Pages,
// so the base path is '/'.
export default defineConfig({
  base: '/',
  build: {
    target: 'es2020',
  },
})
