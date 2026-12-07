import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Three static pages: a chooser at /, plus /facials/ and /massage/.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        facials: resolve(import.meta.dirname, 'facials/index.html'),
        massage: resolve(import.meta.dirname, 'massage/index.html'),
      },
    },
  },
})
