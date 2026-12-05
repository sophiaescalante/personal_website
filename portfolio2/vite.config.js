import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js is lazy-loaded only for the hello screen, so a big chunk is fine
    chunkSizeWarningLimit: 700,
  },
})
