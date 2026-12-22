import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // iOS 15 is the oldest browser we support (docs/scope.md). Vite's default target is Safari 16.4,
  // which rewrites `(min-width: …)` to `(width >= …)`; iOS 15 ignores those rules, so every
  // breakpoint fails there. The dev server doesn't show it: check the output of `npm run build`.
  // This covers syntax only, not newer functions such as Array.prototype.at (iOS 15.4).
  build: { target: 'safari15' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
});
