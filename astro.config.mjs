// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://vyumaportfolio.netlify.app/",
  // リンクに触れた時点で次のページを先読みする
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [preact()]
});