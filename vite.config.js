import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config for the React app and backend API proxy.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward API calls to the Express server in development.
      '/api': {
        target: 'http://localhost:5000',
      },
    },
  },
})
