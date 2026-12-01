import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/skky-preview-m4/',
  plugins: [react()],
})
