import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aridmagazine.com',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  image: {
    responsiveStyles: true,
  },
});
