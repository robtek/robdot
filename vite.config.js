import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the static build works on GitHub Pages under any repo name
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        // split heavy vendor libs into their own cached chunks
        manualChunks: {
        react: ['react', 'react-dom'],
      },
      },
    },
  },
})
