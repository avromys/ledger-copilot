import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: { reporter: ['text', 'html'], thresholds: { lines: 70 } },
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});
