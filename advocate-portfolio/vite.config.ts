import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  // Two plugins here:
  // 1. react()        -> lets Vite understand JSX/TSX and enables Fast Refresh
  //                       (your component state survives a code save in dev mode)
  // 2. tailwindcss()   -> Tailwind v4 plugs directly into Vite instead of needing
  //                       a separate postcss.config.js + tailwind.config.js pair.
  //                       It scans our source files and generates only the CSS we use.
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // This lets every file in the project import like:
      //   import { Navbar } from '@/components/layout/Navbar'
      // instead of the fragile relative path:
      //   import { Navbar } from '../../../components/layout/Navbar'
      // '@' always points at /src, no matter how deep the importing file is nested.
      '@': path.resolve(__dirname, './src'),
    },
  },
})
