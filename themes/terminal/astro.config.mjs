import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com', // TODO: 换成你的域名
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      themes: { light: 'rose-pine-dawn', dark: 'rose-pine' },
      defaultColor: false,
      wrap: false,
    },
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
