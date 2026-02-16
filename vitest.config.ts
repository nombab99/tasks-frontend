import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [sveltekit()],
  test: {
    environment: 'node',
    globals: true,

    // Explicitly exclude browser & e2e tests
    exclude: [
      'node_modules',
      'e2e/**',
      'src/routes/**/*.svelte.spec.ts'
    ],


    browser: {
      enabled: false // explicitly disable browser mode
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html']
    }
  }
});
