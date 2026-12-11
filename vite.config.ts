import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import { interactiveExportPlugin } from './scripts/interactive-export-plugin.ts'

// https://vite.dev/config/
export default defineConfig({
  base: '/uiux-lab/',
  plugins: [react(), tailwindcss(), interactiveExportPlugin()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
