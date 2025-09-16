import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),        // react plugin lagana mat bhoolna
    tailwindcss(),  // tailwind plugin
  ],
})
