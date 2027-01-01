import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

// 更新したページをBingなどに知らせる（IndexNow）。公開の前に今のサイトと見比べ、公開のあとに送る。
// 鍵は所有者の確認用で、公開してよいもの。public/<鍵>.txt と同じにする
const KEY = '066c6efa11e4ea5bae3369ee21ea682e';
const SITE = 'https://bodayuma.com';
const LIST = new URL('./.wrangler/indexnow.json', import.meta.url);

const urls = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replaceAll('&amp;', '&'));
const local = path => readFile(new URL(`./dist/client${path}`, import.meta.url), 'utf8');
const live = async url => {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'manual' });
  return res.ok ? res.text() : '';
};
/** 検索に関わるところだけを取り出す。フォントやCSSの名前が変わっただけなら、更新とみなさない */
const content = html => [
  html.match(/<title>[^<]*/)?.[0],
  html.match(/<meta name="description"[^>]*>/)?.[0],
  html.match(/<main[\s\S]*<\/main>/)?.[0]
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<(?!a )[^>]+>/g, ' ')
    .replace(/<a [^>]*?href="([^"]*)"[^>]*>/g, ' $1 '),
].join(' ').replace(/\s+/g, ' ');

async function check(all) {
  const now = urls(await local('/sitemap.xml'));
  const before = urls(await live(`${SITE}/sitemap.xml`));
  const changed = await Promise.all(now.map(async url =>
    all || content(await local(`${decodeURI(new URL(url).pathname)}index.html`)) !== content(await live(url)) ? url : null));
  const list = [...changed.filter(Boolean), ...before.filter(u => !now.includes(u))];
  await mkdir(new URL('.', LIST), { recursive: true });
  await writeFile(LIST, JSON.stringify(list));
  console.log(`IndexNow: 更新は${list.length}ページ`, list.map(u => new URL(u).pathname).join(' '));
}

async function send() {
  const urlList = JSON.parse(await readFile(LIST, 'utf8'));
  await rm(LIST);
  if (!urlList.length) return;
  const keyLocation = `${SITE}/${KEY}.txt`;
  if ((await live(keyLocation)).trim() !== KEY) throw new Error('鍵のファイルがまだ公開されていません');
  const res = await fetch('https://www.bing.com/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  console.log(`IndexNow: ${urlList.length}ページを知らせました（${res.status}）`);
}

// 通知に失敗しても、公開は止めない
try {
  await (process.argv[2] === 'send' ? send() : check(process.argv.includes('--all')));
} catch (e) {
  console.warn(`IndexNow: 送れませんでした。${e.message}`);
}
