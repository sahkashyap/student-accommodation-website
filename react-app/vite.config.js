import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This config builds the React component into a single bundle that
// can be embedded into the PHP-rendered index.php page by mounting
// it into <div id="react-root"></div>.
//
// During development, run `npm run dev` and open the Vite dev server
// URL directly to preview the component in isolation.
//
// For production, run `npm run build` — this outputs static JS/CSS
// files into react-app/dist/, which you then reference from index.php
// (see the commented <div id="react-root"> and script tag in index.php).

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 5173,
    proxy: {
      // Proxies API calls to the PHP backend during local development
      // Adjust the target if your PHP server runs on a different port
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});
