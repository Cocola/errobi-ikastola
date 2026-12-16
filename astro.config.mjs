import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.errobi-ikastola-kanbo.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
