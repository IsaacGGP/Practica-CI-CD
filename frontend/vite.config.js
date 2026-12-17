import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Configuracion de Vite.
 *
 * El proxy redirige cualquier peticion que empiece con "/api" hacia el
 * backend de Spring Boot (http://localhost:8080). Asi el frontend puede
 * llamar a "/api/videojuegos" sin preocuparse por CORS ni por escribir
 * la URL completa del servidor en el codigo.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
