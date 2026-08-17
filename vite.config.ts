import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base 對應 GitHub Pages 的 repo 路徑：https://<user>.github.io/resume/
export default defineConfig({
  base: '/resume/',
  plugins: [react(), tailwindcss()]
})
