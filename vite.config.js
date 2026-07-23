import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  base: '/Build-Tailwind-CSS/',
  build: {
    outDir: 'docs',
  },
})