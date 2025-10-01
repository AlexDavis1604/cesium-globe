import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      cesium: 'cesium'
    }
  },
  define: {
    // Define global constants for Cesium
    CESIUM_BASE_URL: JSON.stringify('/cesium/')
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          cesium: ['cesium']
        }
      }
    }
  },
  server: {
    fs: {
      allow: ['..']
    }
  }
})
