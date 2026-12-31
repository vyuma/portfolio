import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const MARK = '<meta name="site-fonts">';
const WEIGHTS = { 400: 'Regular', 500: 'Medium' };
const source = weight => readFile(new URL(`./node_modules/@ibm/plex-sans-jp/fonts/complete/woff2/hinted/IBMPlexSansJP-${WEIGHTS[weight]}.woff2`, import.meta.url));

/**
 * ビルドのたびに、サイトで使っている文字だけを抜き出したフォントを作り、各ページに埋め込む。
 * 文章を足しても、次のビルドで自動的に含まれる。開発中は元のフォントをそのまま /dev-fonts/ から配る（BaseLayout）
 */
export const siteFonts = () => ({
  name: 'site-fonts',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use('/dev-fonts/', async (req, res, next) => {
        const weight = req.url.match(/^\/(\d+)\.woff2$/)?.[1];
        if (!WEIGHTS[weight]) return next();
        res.setHeader('Content-Type', 'font/woff2');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.end(await source(weight));
      });
    },
    'astro:build:done': async ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const pages = (await readdir(out, { recursive: true })).filter(f => f.endsWith('.html')).map(f => join(out, f));
      const html = new Map(await Promise.all(pages.map(async p => [p, await readFile(p, 'utf8')])));

      const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
      const targets = [...html].filter(([, t]) => t.includes('</head>') && !t.includes('http-equiv="refresh"'));

      // 言語ごとに分ける。英語のページに日本語の文字を読み込ませない
      const groups = Map.groupBy(targets, ([, t]) => t.match(/<html lang="(\w+)"/)?.[1] ?? 'ja');
      await Promise.all([...groups].map(async ([lang, group]) => {
        const chars = [...new Set([...ascii, ...group.map(([, t]) => t).join('')])].filter(c => c >= ' ').sort().join('');

        // swap: 端末の書体ですぐに文字を出し、フォントが届いたら差し替える。optional だと iPhone の Safari で、届くまで文字が消える
        let head = '';
        let css = '';
        for (const weight of Object.keys(WEIGHTS)) {
          const font = await subsetFont(await source(weight), chars, { targetFormat: 'woff2', keepFeatures: ['palt', 'kern', 'ccmp', 'locl', 'liga', 'calt', 'mark'] });
          const file = `/_astro/plex-${lang}-${weight}.${createHash('sha256').update(font).digest('hex').slice(0, 8)}.woff2`;
          await writeFile(join(out, file), font);
          head += `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`;
          css += `@font-face{font-family:"IBM Plex Sans JP";font-weight:${weight};font-display:swap;src:url(${file}) format("woff2")}`;
          logger.info(`${file} ${Math.round(font.length / 1024)}KB (${[...chars].length}文字)`);
        }

        await Promise.all(group.map(([p, t]) => {
          if (!t.includes(MARK)) throw new Error(`フォントの差し込み位置がありません: ${p}`);
          return writeFile(p, t.replace(MARK, `${head}<style>${css}</style>`));
        }));
      }));
    },
  },
});
