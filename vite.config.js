import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: { target: 'es2022' },
  ssr: { noExternal: ['react-parallax-tilt', 'react-vertical-timeline-component'] },
})
