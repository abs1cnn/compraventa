import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' hace que el build funcione tanto en
// https://usuario.github.io/nombre-repo/ como en un dominio propio.
export default defineConfig({
  plugins: [react()],
  base: './',
})
