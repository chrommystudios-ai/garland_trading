import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              priority: 40,
            },
            {
              name: 'vendor-motion',
              test: /node_modules[\\/](framer-motion|motion|motion-dom|motion-utils)[\\/]/,
              priority: 30,
            },
            {
              name: 'vendor-map',
              test: /node_modules[\\/](leaflet|react-leaflet|@react-leaflet)[\\/]/,
              priority: 20,
            },
            {
              name: 'vendor-gl',
              test: /node_modules[\\/]ogl[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  server: {
    watch: {
      ignored: ['**/dist/**', '**/.git/**', '**/node_modules/**', '**/.refact/**'],
    },
  },
});
