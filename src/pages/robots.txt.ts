import type { APIContext } from 'astro';

// AI検索と、AIが質問に答えるときに読みに来るクローラーも、名前を挙げて許可する
const agents = [
  '*',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended',
];

export const GET = ({ site }: APIContext) =>
  new Response(
    `# AI向けの要約: ${new URL('/llms.txt', site).href}\n\n${agents.map(a => `User-agent: ${a}\n`).join('')}Allow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
