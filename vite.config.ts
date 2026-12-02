import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths: works on https://shehata.tech/ and on
  // https://mohamdshehata.github.io/hano-birthday/ alike.
  base: './',
});
