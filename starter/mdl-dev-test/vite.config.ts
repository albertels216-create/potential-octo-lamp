import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const CODESPACES = !!process.env.CODESPACES;
const HOST = process.env.CODESPACE_NAME ? `${process.env.CODESPACE_NAME}-5173.app.github.dev` : 'localhost';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
  // Codespaces/remote preview may intercept websocket connections and
  // redirect them through an auth flow which breaks Vite HMR (wss) and
  // causes CORS/302 errors seen in the browser. Disable HMR in that
  // environment so the app can load API data without websocket failures.
  hmr: CODESPACES ? false : undefined,
    proxy: {
      '/api': {
        target: 'http://localhost:5174',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
