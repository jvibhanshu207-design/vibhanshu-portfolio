import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // If deploying to GitHub Pages under a repo subpath (e.g. https://user.github.io/repo/),
  // set base: '/repo/' or pass --base=/repo/ during build.
  base: './',
});
