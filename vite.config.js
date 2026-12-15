import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: process.env.COURT_BASE_PATH || '/court/',
  plugins: [vue()],
  server: { port: 5180 }
})
