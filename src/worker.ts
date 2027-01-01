import { handle } from '@astrojs/cloudflare/handler';

/** 元のサイトに記事があるか。落ちている、遅い、消えている、のどれでも false */
const alive = (url: string) =>
  fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(2500) }).then(r => r.ok, () => false);

/**
 * ブログのうち、frontmatter に source.redirect がある記事は、元のサイトへ転送する。
 * 元が開けないときだけ、こちらに残してある控え（ビルド済みのページ）を見せる。
 * 転送先は、控えの canonical から読む（blog/[...slug].astro）
 */
async function blog(request: Request, env: { ASSETS: { fetch: typeof fetch } }) {
  const copy = await env.ASSETS.fetch(request);
  // 変更なし（304）のときも、転送するかどうかは確かめる
  if (copy.status !== 304 && (!copy.ok || !copy.headers.get('Content-Type')?.includes('text/html'))) return copy;

  const page = await env.ASSETS.fetch(new Request(request.url));
  const original = (await page.text()).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!original || new URL(original).host === 'bodayuma.com' || !(await alive(original))) return copy;
  // リンクに触れたときの先読みでは、転送しない
  if (request.headers.get('Sec-Purpose')?.includes('prefetch')) return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  return new Response(null, { status: 302, headers: { Location: original, 'Cache-Control': 'no-store' } });
}

export default {
  fetch: (request: Request, env: any, ctx: any) =>
    new URL(request.url).pathname.startsWith('/blog/') ? blog(request, env) : handle(request, env, ctx),
};
