import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base: './'` mantiene las rutas relativas para que el mismo build funcione
// tal cual en GitHub Pages (subcarpeta /repo/) y en Vercel (raíz).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist', sourcemap: false },
})
