import { defineConfig } from 'vite';
export default defineConfig({
  // Preserve the Vite 7 browser baseline while using the current build tool.
  build: { target: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
});
