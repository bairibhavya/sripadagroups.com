import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const page = path => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      input: {
        home: page('./index.html'),
        projects: page('./projects/index.html'),
        project: page('./project/index.html'),
        contact: page('./contact/index.html'),
      },
    },
  },
});
