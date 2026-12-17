import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/users': 'http://localhost:8000',
      '/appts': 'http://localhost:8000',
      '/watches': 'http://localhost:8000',
      '/images': 'http://localhost:8000',
      '/css': 'http://localhost:8000'
    }
  }
})
