// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";
import { siteFonts } from "./fonts.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://bodayuma.com/",
  // リンクに触れた時点で次のページを先読みする
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // CSSは小さいのでHTMLに含め、読み込み待ちをなくす
  build: { inlineStylesheets: 'always' },
  integrations: [preact(), siteFonts()]
});