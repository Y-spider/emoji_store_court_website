import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: process.env.SITE_BASE_PATH || process.env.COURT_BASE_PATH || '/',
  plugins: [vue()],
  server: { port: 5180 }
})
