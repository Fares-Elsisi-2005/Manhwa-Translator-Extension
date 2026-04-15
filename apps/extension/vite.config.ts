import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { crx } from '@crxjs/vite-plugin';
import manifest from './manifest.json';

export default defineConfig({
  plugins: [react(), crx({ manifest })],
  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      port: 5173,
    },
    // Required for CRXJS to handle HMR correctly in Manifest V3
    cors: true,
    origin: 'http://localhost:5173',
  },
  // @ts-ignore - Vitest types might not be in the global scope here
  test: {
    globals: true,
    environment: 'node',
    passWithNoTests: true,
  },
});
