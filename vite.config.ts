import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/civiora-ai-3.0/',
  plugins: [react(), tailwindcss()],
})
