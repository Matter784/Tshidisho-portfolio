import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so the built site works from any folder or subpath (e.g. GitHub Pages)
  base: './',
  server: { port: 5173, open: true },
});
