// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import { csp } from "./csp.mjs";
import { siteFonts } from "./fonts.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://bodayuma.com/",
  // リンクに触れた時点で次のページを先読みする
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // CSSは小さいのでHTMLに含め、読み込み待ちをなくす
  build: { inlineStylesheets: 'always' },
  // 行内の要素どうしの空白を、これまでどおり残す
  compressHTML: true,
  // 指定しないと、スクロール連動のアニメーションが、ブラウザの読めない短い書き方に圧縮されて止まる
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
  // ページはこれまでどおりビルド時に作る。サーバーで動くのは server:defer を付けた部品（Contests.astro）だけ
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  session: false,
  integrations: [siteFonts(), csp()]
});