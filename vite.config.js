import { defineConfig } from 'vite';
export default defineConfig({
  // Relative paths let one build work at a site root and in a folder such as /Shogun-s-Map/.
  base: './',
  // Preserve the Vite 7 browser baseline while using the current build tool.
  build: { target: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
});
