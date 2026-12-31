// 英語版があるページ。src/i18n/index.ts の TRANSLATED とそろえる
const PAGES = /^\/(?:(?:achievements|products|career|contact|food|blog)\/?)?$/;

// 検索エンジンやSNS、AIのロボットには、求められたURLの内容をそのまま返す
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|claude-user|chatgpt-user|perplexity-user|google-extended/i;

/** ブラウザの言語設定に日本語がなければ英語版へ。ヘッダーで言語を選んだ人は、その選択を優先する */
export function wantsEnglish(request) {
  const chosen = request.headers.get('Cookie')?.match(/(?:^|;\s*)lang=(ja|en)\b/)?.[1];
  if (chosen) return chosen === 'en';
  const accept = request.headers.get('Accept-Language');
  if (!accept || accept.trim() === '*' || BOT.test(request.headers.get('User-Agent') ?? '')) return false;
  return !/(?:^|,)\s*ja\b/i.test(accept);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!PAGES.test(url.pathname)) return env.ASSETS.fetch(request);

    if (wantsEnglish(request)) {
      const path = url.pathname.replace(/\/?$/, '/');
      return new Response(null, {
        status: 302,
        headers: { Location: `/en${path}${url.search}`, 'Cache-Control': 'private, no-store', Vary: 'Accept-Language, Cookie' },
      });
    }
    const page = await env.ASSETS.fetch(request);
    const response = new Response(page.body, page);
    response.headers.append('Vary', 'Accept-Language, Cookie');
    return response;
  },
};
