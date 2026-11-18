import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // one entry per page
      input: {
        main: resolve(__dirname, 'index.html'),
        sources: resolve(__dirname, 'sources.html'),
      },
    },
  },
})
