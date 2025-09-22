import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const CODESPACES = !!process.env.CODESPACES
const HOST = process.env.CODESPACE_NAME
  ? `${process.env.CODESPACE_NAME}-5173.app.github.dev`
  : 'localhost'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    hmr: CODESPACES
      ? { protocol: 'wss', host: HOST, clientPort: 443 }
      : undefined,
  },
  preview: {
    port: 5173,
    strictPort: true,
  },
})
