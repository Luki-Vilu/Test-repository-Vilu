import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages serves the built app under /Test-repository-Vilu/, not /
  // (only for the production build — the local dev server still runs at /)
  base: command === 'build' ? '/Test-repository-Vilu/' : '/',
}))
