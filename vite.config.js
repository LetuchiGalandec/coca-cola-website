import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  // Set base to repo name for GitHub Pages deployment.
  // For a custom domain, change this to '/'.
  base: '/coca-cola-website/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        phone: resolve(__dirname, 'phone.html'),
        lumina: resolve(__dirname, 'src/index.html'),
      },
    },
  },
})
