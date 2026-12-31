import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { achievements } from '../data/achievements';
import { careers } from '../data/career';
import { profile } from '../data/profile';
import { GET as summary } from './llms.txt';

const ym = (d: Date) => `${d.getFullYear()}年${d.getMonth() + 1}月`;

// llms.txt の内容に、全実績・全経歴・ブログ本文を足した詳細版
export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  const base = await (await summary(context)).text();

  const text = `${base}
# 詳細

## 全実績（${achievements.length}件、新しい順）

${[...achievements].sort((a, b) => b.date.getTime() - a.date.getTime()).map(a => {
  const links = a.urlDescription.map((l, i) => `[${l}](${a.url[i]})`).join('、');
  return `- ${ym(a.date)} ${a.title}${a.results ? `: ${a.results}` : ''}${a.description ? ` — ${a.description}` : ''}${links ? ` ${links}` : ''}`;
}).join('\n')}

## 経歴（新しい順）

${[...careers].sort((a, b) => b.startDate.getTime() - a.startDate.getTime()).map(c =>
  `- ${ym(c.startDate)}${c.endDate ? `〜${ym(c.endDate)}` : ''} ${c.title}（${c.organization}）${c.description ? `: ${c.description}` : ''}`).join('\n')}

## 所属とコミュニティ

${profile.organizations.map(o => `- ${o}`).join('\n')}

## 関心のある分野

${profile.interests.join('、')}

## ブログ本文

${posts.map(p => `### ${p.data.title}（${p.data.pubDate.toISOString().slice(0, 10)}）\n\n${(p.body ?? '').trim().replace(/^(#+) /gm, '##$1 ')}`).join('\n\n')}
`;
  return new Response(text.replaceAll('\u200b', ''), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
