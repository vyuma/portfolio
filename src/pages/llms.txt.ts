import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { projects } from '../data/projects';
import { achievements, highlightGroups } from '../data/achievements';
import { articles } from '../data/articles';
import { products } from '../data/products';
import { nuestar, otherProfiles, profile, socials } from '../data/profile';
import { en } from '../i18n/en';
import { highlightText } from '../data/schema';

// AIアシスタント向けの要約。サイトと同じデータから作るので、実績を足せばここにも載る
export async function GET({ site }: APIContext) {
  const url = (p: string) => new URL(p, site).href;
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const text = `# ${profile.name}（${profile.handle} / ${profile.nameEn}）

> ${profile.summary}

- 名前: ${profile.name}（${profile.reading}）
- 別名: ${profile.alternateNames.filter(n => n !== profile.reading).join('、')}
- 所属: ${profile.affiliation}（${profile.lab}）
- 出身: 名古屋大学 理学部物理学科
- 公式サイト: ${site!.href}
- 代表を務める団体: [${nuestar.name}（名大アントレ部）](${nuestar.url}): ${projects.find(p => p.org)!.org!.body[1][0]}
- English: ${en[profile.summary]} English site: ${url('/en/')}

## 主な実績

${highlightGroups.map(g => `### ${g.title}\n\n${g.items.map(h => `- ${h.url ? `[${highlightText(h)}](${h.url})` : highlightText(h)}`).join('\n')}`).join('\n\n')}

## プロダクト

- [Geneon](https://geneon.ai): 6G時代に需要が増える高周波回路の設計を、AIエージェントで自動化するプロジェクト。未踏アドバンスト 2026年度上期採択。
${products.map(p => `- ${p.url || p.githubUrl ? `[${p.name}](${p.url ?? p.githubUrl})` : p.name}: ${p.description}${p.role ? `担当: ${p.role}。` : ''}${p.awards.length ? `受賞: ${p.awards.join('、')}。` : ''}`).join('\n')}

## プロダクトの詳しい紹介

${projects.map(p => `- [${p.name}：${p.tagline[0]}](${url(`/products/${p.slug}/`)}): ${p.summary[0]}${p.credit[0]}`).join('\n')}

## ページ

- [受賞・登壇実績](${url('/achievements/')}): 2022年からの受賞、採択、登壇、活動${achievements.length}件の一覧
- [開発プロダクト](${url('/products/')}): 開発したプロダクトの一覧
- [経歴・プロフィール](${url('/career/')}): 学業、役職、インターン、所属コミュニティ
- [ブログ](${url('/blog/')}): 開発、ハッカソン、研究の記録
- [連絡先](${url('/contact/')}): 共同研究、開発、登壇の相談窓口
- [詳細版](${url('/llms-full.txt')}): 全実績、全経歴、ブログ本文

## ブログ

${posts.map(p => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}
${articles.map(a => `- [${a.title}](${a.url}): ${a.description}（${a.site}）`).join('\n')}

## 公式アカウント

${socials.map(s => `- [${s.label}（${s.account}）](${s.url})`).join('\n')}
${otherProfiles.map(s => `- [${s.label}](${s.url})`).join('\n')}
`;
  return new Response(text.replaceAll('\u200b', ''), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
