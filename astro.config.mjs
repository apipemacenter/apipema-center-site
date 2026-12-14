import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://apipemacenter.com.br',
  output: 'static',
  build: {
    format: 'file',
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
  },
});
