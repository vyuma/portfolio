import { projects } from '../data/projects';
import { en as dict } from './en';

/** 英語版があるページ。ここにない場所（ブログ記事など）は日本語だけ */
const TRANSLATED = new RegExp(`^/(?:(?:achievements|products(?:/(?:${projects.map(p => p.slug).join('|')}))?|career|contact|food|blog)/?)?$`);

const missing = new Set<string>();

/** ページのURLから言語を決める。英語版は /en/ 以下 */
export function useLang(url: URL) {
  const en = /^\/en(\/|$)/.test(url.pathname);
  const base = en ? url.pathname.replace(/^\/en/, '') || '/' : url.pathname;

  return {
    en,
    /** 日本語 / 英語 をその場で書き分ける */
    l: <T>(ja: T, english: T): T => (en ? english : ja),
    /** データの日本語を訳す。訳がなければ日本語のまま出し、ビルド時に知らせる */
    t: (s: string): string => {
      if (!en || !/[ぁ-んァ-ヶ一-龠]/.test(s)) return s;
      const hit = dict[s.replaceAll('\u200b', '')];
      if (!hit && !missing.has(s)) {
        missing.add(s);
        console.warn(`[英訳なし] ${s}`);
      }
      return hit ?? s;
    },
    /** サイト内リンク */
    to: (path: string) => (en && TRANSLATED.test(path) ? `/en${path}` : path),
    /** もう一方の言語の同じページ。ない場合はトップ */
    other: en ? base : `/en${TRANSLATED.test(base) ? base : '/'}`,
    /** 両方の言語があるページの、日本語側のパス */
    pair: TRANSLATED.test(base) ? base : undefined,
  };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const month = (n: number) => MONTHS[n];
