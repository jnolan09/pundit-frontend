import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite builds and serves the React app (the replacement for Create React App)
export default defineConfig({
  plugins: [react()],
})