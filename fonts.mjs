import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const MARK = '<meta name="site-fonts">';
const WEIGHTS = { 400: 'Regular', 500: 'Medium' };

/**
 * ビルドのたびに、サイトで使っている文字だけを抜き出したフォントを作り、各ページに埋め込む。
 * 文章を足しても、次のビルドで自動的に含まれる。開発中は Google Fonts を使う（BaseLayout）
 */
export const siteFonts = () => ({
  name: 'site-fonts',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const pages = (await readdir(out, { recursive: true })).filter(f => f.endsWith('.html')).map(f => join(out, f));
      const html = new Map(await Promise.all(pages.map(async p => [p, await readFile(p, 'utf8')])));

      const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
      const chars = [...new Set([...ascii, ...[...html.values()].join('')])].filter(c => c >= ' ').sort().join('');

      let head = '';
      let css = '';
      for (const [weight, name] of Object.entries(WEIGHTS)) {
        const source = await readFile(new URL(`./node_modules/@ibm/plex-sans-jp/fonts/complete/woff2/hinted/IBMPlexSansJP-${name}.woff2`, import.meta.url));
        const font = await subsetFont(source, chars, { targetFormat: 'woff2', keepFeatures: ['palt', 'kern', 'ccmp', 'locl', 'liga', 'calt', 'mark'] });
        const file = `/_astro/plex-${weight}.${createHash('sha256').update(font).digest('hex').slice(0, 8)}.woff2`;
        await writeFile(join(out, file), font);
        head += `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`;
        css += `@font-face{font-family:"IBM Plex Sans JP";font-weight:${weight};font-display:swap;src:url(${file}) format("woff2")}`;
        logger.info(`${file} ${Math.round(font.length / 1024)}KB (${[...chars].length}文字)`);
      }

      await Promise.all([...html].filter(([, t]) => t.includes('</head>') && !t.includes('http-equiv="refresh"')).map(([p, t]) => {
        if (!t.includes(MARK)) throw new Error(`フォントの差し込み位置がありません: ${p}`);
        return writeFile(p, t.replace(MARK, `${head}<style>${css}</style>`));
      }));
    },
  },
});
