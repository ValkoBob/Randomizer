import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { famousThemes } from './vite-plugins/famousThemes';

export default defineConfig({
  plugins: [react(), famousThemes()],
  // Relative asset paths: works both at valkobob.github.io/Randomizer/ and on a custom domain.
  base: './',
  server: { port: 4599 },
});
