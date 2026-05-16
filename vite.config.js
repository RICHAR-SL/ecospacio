import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // <--- Asegúrate de que diga plugin-react-swc

export default defineConfig({
  plugins: [react()],
  base: '/ecospacio/', 
  build: {
    outDir: 'docs', 
  }
})