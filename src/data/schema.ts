/** 検索エンジンとAI検索に、誰のサイトかを伝える構造化データ（schema.org）。画面に出している事実だけを載せる */
import type { Project } from './projects';
import { highlightGroups, type Highlight } from './achievements';
import { products, type Product } from './products';
import { nuestar, otherProfiles, profile, socials } from './profile';

const clean = (s: string) => s.replaceAll('\u200b', '');
const abs = (path: string, site: URL) => new URL(path, site).href;

/** 「2026年9月 OpenAI Codex Student Builder Fest 優勝（Poietra）」 */
export const highlightText = (h: Highlight) => {
  const [y, m] = h.date.split('.');
  return clean(`${y}年${m}月 ${h.event} ${h.result}${h.product ? `（${h.product}）` : ''}`);
};

const awardItems = highlightGroups
  .flatMap(g => g.items)
  .filter(h => /賞|優勝|グランプリ|顕彰|位|1st|Award/.test(h.result + h.event) && !/^採択|^国内プログラム採択/.test(h.result));

const personRef = (site: URL) => ({ '@type': 'Person', '@id': abs('/#person', site), name: profile.name, url: site.href });

/** t を渡すと英語になる */
export const person = (site: URL, t?: (s: string) => string) => ({
  ...personRef(site),
  ...(t && { name: profile.nameEn }),
  alternateName: t ? [profile.name, 'yaduya', 'やづや', 'bodayuma'] : profile.alternateNames,
  description: t ? t(profile.summary) : profile.summary,
  jobTitle: t ? 'Full-stack engineer' : 'フルスタックエンジニア',
  affiliation: { '@type': 'CollegeOrUniversity', name: t ? 'Graduate School of Medicine, Nagoya University' : '名古屋大学大学院 医学系研究科' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: t ? 'Department of Physics, Nagoya University' : '名古屋大学 理学部物理学科' },
  knowsAbout: t ? profile.interests.map(t) : profile.interests,
  award: t ? awardItems.map(h => `${h.date} ${t(h.event)}: ${t(h.result)}`) : awardItems.map(highlightText),
  memberOf: { '@type': 'Organization', ...nuestar },
  sameAs: [...socials, ...otherProfiles].map(s => s.url),
});

export const website = (site: URL) => ({
  '@type': 'WebSite',
  '@id': abs('/#website', site),
  url: site.href,
  name: '坊田 裕磨（やづや）',
  alternateName: ['やづや', 'yaduya', 'bodayuma'],
  inLanguage: ['ja', 'en'],
  publisher: { '@id': abs('/#person', site) },
});

export const breadcrumb = (site: URL, home: string, homePath: string, ...items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[home, homePath] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path, site),
  })),
});

/** プロダクトの個別ページ */
export const projectSchema = (site: URL, p: Project, en: boolean, name: string) => ({
  '@type': 'CreativeWork',
  '@id': abs(`/products/${p.slug}/#product`, site),
  name,
  description: p.summary[en ? 1 : 0],
  ...(p.url && { url: p.url }),
  mainEntityOfPage: abs(`${en ? '/en' : ''}/products/${p.slug}/`, site),
  ...(p.githubUrl && { sameAs: p.githubUrl }),
  ...(p.awards.length && { award: p.awards.map(a => `${a.date} ${a.event[en ? 1 : 0]} ${a.result[en ? 1 : 0]}`) }),
  ...(p.org && { publisher: { '@type': 'Organization', name: p.org.name, url: p.org.url, description: p.org.body[0][en ? 1 : 0] } }),
  contributor: { '@id': abs('/#person', site) },
  subjectOf: p.sources.map(s => ({ '@type': 'WebPage', name: s.label[en ? 1 : 0], url: s.url })),
});

const geneon: Product = {
  name: 'Geneon',
  description: '6G時代に需要が増える高周波回路の設計を、AIエージェントで自動化するプロジェクト。',
  awards: ['未踏アドバンスト IPA 2026年度上期 採択'],
  url: 'https://geneon.ai',
};

export const productList = (site: URL, t: (s: string) => string = clean) => ({
  '@type': 'ItemList',
  name: t('開発プロダクト'),
  itemListElement: [geneon, ...products].map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'CreativeWork',
      name: t(p.name),
      description: t(p.description),
      ...(p.url && { url: p.url }),
      ...(p.githubUrl && { sameAs: p.githubUrl }),
      ...(p.awards.length && { award: p.awards.map(t) }),
      contributor: { '@id': abs('/#person', site) },
    },
  })),
});

export const blogPosting = (site: URL, path: string, d: { title: string; description: string; pubDate: Date; updatedDate?: Date; tags: string[] }) => ({
  '@type': 'BlogPosting',
  headline: d.title,
  description: d.description,
  datePublished: d.pubDate.toISOString().slice(0, 10),
  dateModified: (d.updatedDate ?? d.pubDate).toISOString().slice(0, 10),
  keywords: d.tags,
  inLanguage: 'ja',
  mainEntityOfPage: abs(path, site),
  image: abs('/og.jpg', site),
  author: personRef(site),
});
