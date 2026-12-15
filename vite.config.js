import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built app load from file:// inside Electron
// and from any sub-folder on a website.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
