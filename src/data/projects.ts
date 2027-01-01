/** プロダクトの個別ページ（/products/<slug>/）。公式サイトや主催者の発表で確かめられることだけを書く */
type Text = readonly [ja: string, en: string];

export interface Project {
  slug: string;
  /** products.ts の name とそろえる（画像を借りる） */
  name: string;
  tagline: Text;
  summary: Text;
  role?: Text;
  /** 本人の関わり方を1文で。検索結果の説明文と llms.txt に使う */
  credit: Text;
  team?: Text;
  since?: Text;
  body: Text[];
  awards: { date: string; event: Text; result: Text; url: string }[];
  url: string;
  githubUrl?: string;
  /** 公式発表や記事 */
  sources: { label: Text; url: string }[];
}

export const projects: Project[] = [
  {
    slug: 'geneon',
    name: 'Geneon',
    tagline: ['高周波回路をAIで自動設計', 'AI that designs high-frequency circuits'],
    summary: ['Geneonは、高周波回路の設計をAIエージェントで自動化するプロジェクトです。IPAの2026年度上期 未踏アドバンスト事業に採択されました。', 'Geneon is a project that automates the design of high-frequency circuits with AI agents. It was selected for IPA\'s MITOU Advanced program in the first half of fiscal 2026.'],
    role: ['機械学習エンジニア', 'Machine learning engineer'],
    team: ['3人', 'Three people'],
    credit: ['坊田裕磨（やづや）は、3人チームの機械学習エンジニアです。', 'Yuma Boda (yaduya) is the machine learning engineer in a team of three.'],
    body: [
      ['6Gや自動運転の通信を支える高周波回路は、これから需要が増えると見込まれています。一方で設計には、時間のかかる電磁界シミュレーションを何度も繰り返す必要があり、仕上がりは熟練技術者の経験に左右されます。', 'Demand for the high-frequency circuits behind 6G and self-driving cars is expected to grow. Designing them means repeating slow electromagnetic simulations many times, and the result depends on the experience of a few skilled engineers.'],
      ['Geneonは、この試行錯誤をAIエージェントに任せて、設計にかかる時間を短くすることを目指しています。熟練者の設計ノウハウをAIに蓄え、受け継げるようにすることも目標です。', 'Geneon aims to shorten design time by handing that trial and error to AI agents, and to store expert know-how in AI so that it can be passed on.'],
    ],
    awards: [
      { date: '2026.6', event: ['未踏アドバンスト事業', 'MITOU Advanced'], result: ['IPA 2026年度上期 採択（応募206件から17件）', 'Selected by IPA, first half of fiscal 2026 (17 of 206 applications)'], url: 'https://www.ipa.go.jp/jinzai/mitou/advanced/2026first/gaiyou-fj-1.html' },
    ],
    url: 'https://geneon.ai',
    sources: [
      { label: ['IPAのプロジェクト概要', 'Project summary by IPA (Japanese)'], url: 'https://www.ipa.go.jp/jinzai/mitou/advanced/2026first/gaiyou-fj-1.html' },
      { label: ['採択の紹介記事（学生アイデアファクトリー）', 'Article by Student Idea Factory (Japanese)'], url: 'https://si-fa.net/news/alum00000021/' },
    ],
  },
  {
    slug: 'piiin',
    name: 'PiiiN',
    tagline: ['キャラクターと続ける姿勢改善アプリ', 'A posture app with characters that keep you going'],
    summary: ['PiiiN（ピーン）は、猫背が気になるデスクワーカーのための無料の姿勢改善アプリです。カメラが姿勢の崩れに気づき、キャラクター「ピンアナゴ」が知らせます。', 'PiiiN is a free posture app for people who work at a desk. The camera notices when you slouch, and a garden eel character lets you know.'],
    role: ['PM（プロジェクトマネージャー）', 'Project manager'],
    credit: ['坊田裕磨（やづや）がPMを務めています。', 'Yuma Boda (yaduya) is the project manager.'],
    body: [
      ['はじめに正しい姿勢を登録しておくと、作業中の姿勢をカメラで見守ります。姿勢が崩れるとピンアナゴが大きくなって知らせ、どこを直せばよいかも教えます。正しい姿勢に戻ると褒めてくれます。', 'You register a good posture first, and the camera watches over you as you work. When you slouch, the eel grows larger and points out what to fix. When you sit up again, it praises you.'],
      ['正しい姿勢を続けられた割合が高いと、新しい仲間が増えます。Web、macOS、Windows、iPhoneで動き、登録せずに始められます。', 'The longer you keep a good posture, the more characters you meet. It runs on the web, macOS, Windows and iPhone, with no sign-up needed.'],
    ],
    awards: [
      { date: '2026.11', event: ['技育展 2026', 'Geekten 2026'], result: ['準優勝・CyberAgent賞・Works Human Intelligence賞', '2nd place, CyberAgent Award, Works Human Intelligence Award'], url: 'https://prtimes.jp/main/html/rd/p/000000102.000045025.html' },
      { date: '2026.11', event: ['GMO DESIGN AWARD 2026', 'GMO DESIGN AWARD 2026'], result: ['入選', 'Selected'], url: 'https://gmo-design-award.com/' },
      { date: '2026.10', event: ['グッドデザイン・ニューホープ賞', 'Good Design New Hope Award'], result: ['入選', 'Selected'], url: 'https://newhope.g-mark.org/award2026.html' },
      { date: '2026.9', event: ['技育博 2026 vol.2', 'Geekhaku 2026 vol.2'], result: ['CARTA HOLDINGS賞', 'CARTA HOLDINGS Award'], url: 'https://geek.supporterz.jp/geekhaku/2026' },
      { date: '2026.5', event: ['Hack-1グランプリ 2026 オンライン枠', 'Hack-1 Grand Prix 2026, online division'], result: ['グランプリ・オーディエンス賞', 'Grand Prix, Audience Award'], url: 'https://developers.gmo.jp/cultures/interview/83991/' },
    ],
    url: 'https://www.piiin.app/',
    githubUrl: 'https://github.com/vyuma/posture-app',
    sources: [
      { label: ['技育展 2026の発表', 'Geekten 2026 announcement (Japanese)'], url: 'https://prtimes.jp/main/html/rd/p/000000102.000045025.html' },
      { label: ['Hack-1グランプリの受賞インタビュー', 'Hack-1 Grand Prix winner interview (Japanese)'], url: 'https://developers.gmo.jp/cultures/interview/83991/' },
    ],
  },
  {
    slug: 'poietra',
    name: 'Poietra',
    tagline: ['友人やAIと一緒に動画を作るモーションスタジオ', 'A motion studio to share with friends and AI'],
    summary: ['Poietraは、友人やAIと同じ画面で動画を作れる、ブラウザーのモーションスタジオです。OpenAI Codex Student Builder Fest 2026で優勝しました。', 'Poietra is a browser-based motion studio where you make videos on the same canvas with friends and AI. It won the OpenAI Codex Student Builder Fest 2026.'],
    team: ['4人', 'Four people'],
    credit: ['坊田裕磨（やづや）が4人チームで開発しました。', 'Built by Yuma Boda (yaduya) in a team of four.'],
    body: [
      ['文字、図形、数式、画像、動画を1つの画面に並べて動かせます。動きの始まりや長さは、部品ごとに細かく決められます。', 'Text, shapes, equations, images and video all move on one canvas, and you can set when each movement starts and how long it takes.'],
      ['リンクを送るだけで友人を招待でき、ログインは要りません。チャットでAIに頼むと編集の案が返ってくるので、確かめてから取り入れ、続きは自分の手で直せます。', 'Invite friends with a link, no login required. Ask the AI in the chat and it proposes edits, which you review, apply and then refine by hand.'],
    ],
    awards: [
      { date: '2026.11', event: ['U-22プログラミング・コンテスト', 'U-22 Programming Contest'], result: ['経済産業省商務情報政策局長賞', 'METI Bureau Director-General\'s Award'], url: 'https://u22procon.com/report/final.html' },
      { date: '2026.9', event: ['OpenAI Codex Student Builder Fest 2026', 'OpenAI Codex Student Builder Fest 2026'], result: ['優勝', '1st place'], url: 'https://realsound.jp/tech/2026/09/post-2534378.html' },
    ],
    url: 'https://poietra.com',
    sources: [
      { label: ['Real Soundの記事', 'Article by Real Sound (Japanese)'], url: 'https://realsound.jp/tech/2026/09/post-2534378.html' },
      { label: ['教育家庭新聞の記事', 'Article by Kyoiku Katei Shimbun (Japanese)'], url: 'https://www.kknews.co.jp/news/0928n01codex' },
      { label: ['U-22プログラミング・コンテストの最終審査会レポート', 'U-22 Programming Contest final report (Japanese)'], url: 'https://u22procon.com/report/final.html' },
    ],
  },
  {
    slug: 'physiquest',
    name: 'Physiquest',
    tagline: ['物理学を体感しながら学べる無料サービス', 'A free way to get a feel for physics'],
    summary: ['Physiquestは、アニメーションと教科書攻略、掲示板で、物理学を体感しながら学べる無料のオンラインサービスです。', 'Physiquest is a free online service for getting a feel for physics, with animations, textbook guides and a forum.'],
    role: ['代表', 'Lead'],
    credit: ['坊田裕磨（やづや）が代表を務めています。', 'Led by Yuma Boda (yaduya).'],
    since: ['2023年5月から参加', 'Joined in May 2023'],
    body: [
      ['大学の物理は、数学が急に難しくなり、教科書の式の間で何が起きているのか分からなくなりがちです。Physiquestは、抽象的な概念をアニメーションで見せ、教科書の行間を言葉で補います。', 'University physics gets hard when the mathematics jumps and textbooks skip steps. Physiquest shows abstract ideas as animations and fills in what the textbook leaves out.'],
      ['値を変えて法則の動きを試したり、掲示板で質問したりできます。力学、電磁気学、熱力学、量子力学などを扱っています。', 'You can change values to see how a law behaves, and ask questions on the forum. Topics include mechanics, electromagnetism, thermodynamics and quantum mechanics.'],
    ],
    awards: [
      { date: '2026.2', event: ['Tongali インド研修 ピッチコンテスト', 'Tongali India training pitch contest'], result: ['1st place', '1st place'], url: 'https://tongali.net/events/india-acceleration/' },
      { date: '2026.2', event: ['Tongali Demo Day', 'Tongali Demo Day'], result: ['Beyond the Challenge Award', 'Beyond the Challenge Award'], url: 'https://tongali.net/events/demoday2026/' },
      { date: '2026.2', event: ['技育博 2025 vol.6', 'Geekhaku 2025 vol.6'], result: ['DeNA賞・CARTA賞', 'DeNA Award, CARTA Award'], url: 'https://geek.supporterz.jp/geekhaku/2025' },
      { date: '2025.11', event: ['Tongali アイディアピッチコンテスト 2025', 'Tongali Idea Pitch Contest 2025'], result: ['優秀賞・海外チャレンジ賞・野村證券賞', 'Excellence, Overseas Challenge and Nomura Securities Awards'], url: 'https://tongali.net/pitch-contest2025/#result' },
      { date: '2025.3', event: ['100program 第7期', '100program, 7th cohort'], result: ['Social Impact賞', 'Social Impact Award'], url: 'https://100program.jp/' },
      { date: '2025.2', event: ['LINEヤフー Open Hack U 2025 Nagoya', 'LINE Yahoo Open Hack U 2025 Nagoya'], result: ['最優秀賞・Happy Hacking賞', 'Grand Prize, Happy Hacking Award'], url: 'https://hacku.yahoo.co.jp/hacku2025_nagoya/' },
    ],
    url: 'https://www.physiquest.net',
    githubUrl: 'https://github.com/vyuma/physiquest_animation_generator',
    sources: [
      { label: ['Tongali アイディアピッチコンテスト2025の開催報告', 'Tongali Idea Pitch Contest 2025 report (Japanese)'], url: 'https://tongali.net/news/contest/26961/' },
      { label: ['Open Hack U 2025 Nagoyaの結果', 'Open Hack U 2025 Nagoya results (Japanese)'], url: 'https://hacku.yahoo.co.jp/hacku2025_nagoya/' },
    ],
  },
];

export const projectPath = (name: string) => {
  const p = projects.find(x => x.name === name);
  return p && `/products/${p.slug}/`;
};
