import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MARK = '__SCRIPT_HASHES__';

/** このサイトに書いたスクリプトだけを動かす。ビルドのたびにハッシュを計算し、public/_headers の印と置き換える */
export const csp = () => ({
  name: 'csp',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const pages = (await readdir(out, { recursive: true })).filter(f => f.endsWith('.html'));
      const hashes = new Set();
      for (const page of pages) {
        const html = await readFile(join(out, page), 'utf8');
        for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
          if (/\ssrc=|application\/ld\+json/.test(attrs)) continue;
          hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
        }
      }
      const file = join(out, '_headers');
      const headers = await readFile(file, 'utf8');
      if (!headers.includes(MARK)) throw new Error(`_headers に ${MARK} がありません`);
      const result = headers.replace(MARK, [...hashes].sort().join(' '));
      // Cloudflareは1行2,000文字まで
      const longest = Math.max(...result.split('\n').map(l => l.length));
      if (longest > 2000) throw new Error(`_headers の行が長すぎます: ${longest}文字`);
      await writeFile(file, result);
      logger.info(`スクリプト${hashes.size}個、最長の行 ${longest}文字`);
    },
  },
});
