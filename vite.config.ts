import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard Vite + React configuration (zero extra Vercel config needed)
export default defineConfig({
  plugins: [react()]
});
