import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { projects } from '../data/projects';

// 固定ページは src/pages から自動で集めるので、ページを足せばサイトマップにも載る
const files = Object.keys(import.meta.glob('./**/*.astro'));
const redirects = ['/about/', '/timeline/', '/404/', '/tags/'];

export async function GET({ site }: APIContext) {
  const pages = files
    .filter(f => !f.includes('['))
    .map(f => f.replace(/^\./, '').replace(/(index)?\.astro$/, '').replace(/\/?$/, '/'))
    .filter(p => !redirects.includes(p));

  const posts = await getCollection('blog', ({ data }) => !data.draft);
  // 記事が3件未満のタグページは noindex（tags/[tag].astro）なので載せない
  const tags = [...new Set(posts.flatMap(p => p.data.tags))]
    .filter(t => posts.filter(p => p.data.tags.includes(t)).length >= 3);

  const entries: { path: string; lastmod?: Date }[] = [
    ...pages.sort().map(path => ({ path })),
    ...projects.flatMap(p => [`/products/${p.slug}/`, `/en/products/${p.slug}/`]).map(path => ({ path })),
    // 元のサイトへ転送する記事は載せない
    ...posts.filter(p => !p.data.source?.redirect).map(p => ({ path: `/blog/${p.id}/`, lastmod: p.data.updatedDate ?? p.data.pubDate })),
    ...tags.map(t => ({ path: `/tags/${t}/` })),
  ];

  const urls = entries.map(({ path, lastmod }) => {
    const loc = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
