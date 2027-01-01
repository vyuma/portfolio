import type { ImageMetadata } from 'astro';
import hackathonAgentStage from '../assets/products/hackathon-agent-stage.jpg';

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
  /** 公開中のサイト。公開を終えたものは書かない */
  url?: string;
  githubUrl?: string;
  /** 画面の画像（products.ts の image）の代わりに見せる写真 */
  photo?: { src: ImageMetadata; alt: Text };
  /** YouTubeの動画。長い配信は、発表が始まる秒数を start に書く */
  /** 動画の表紙と同じ絵になるときなど、個別ページに画像を出さない */
  hideShot?: boolean;
  videos?: { id: string; start?: number; title: Text }[];
  /** 工夫したことなどの箇条書き */
  sections?: { title: Text; items: Text[] }[];
  /** 公開している団体の説明 */
  org?: { name: string; url: string; body: Text[] };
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
    videos: [{ id: 'LirAmve0kX4', start: 5623, title: ['技育展2026 決勝大会での発表', 'Presentation at the Geekten 2026 finals (Japanese)'] }],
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
    videos: [{ id: 'iqEnVmF_AMQ', title: ['U-22プログラミング・コンテスト2026 最終審査会での発表', 'Presentation at the U-22 Programming Contest 2026 finals (Japanese)'] }],
    sources: [
      { label: ['OpenAI Codex Student Builder Fest優勝の紹介（ChatGPT公式Instagram）', 'Codex Student Builder Fest winners (official ChatGPT Instagram, Japanese)'], url: 'https://www.instagram.com/reel/DhhmZrRhr4N/' },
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
      { date: '2026.6', event: ['JStarX スタンフォードコース', 'J-StarX Stanford Course'], result: ['国内プログラム採択', 'Selected for the domestic program'], url: 'https://www.jetro.go.jp/services/j-starx/pre-startup.html' },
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
      { label: ['アイディアピッチコンテスト2025 決勝出場チームの紹介動画（Instagram）', 'Tongali Idea Pitch Contest 2025 finalist video (Instagram, Japanese)'], url: 'https://www.instagram.com/reel/DQoBj0KD2zc/' },
      { label: ['Open Hack U 2025 Nagoyaの結果', 'Open Hack U 2025 Nagoya results (Japanese)'], url: 'https://hacku.yahoo.co.jp/hacku2025_nagoya/' },
    ],
  },
  {
    slug: 'challenge-sheet',
    name: '魔法のチャレンジシート',
    tagline: ['学生が応募できるハッカソンとビジコンの一覧', 'Hackathons and business contests open to students'],
    summary: ['魔法のチャレンジシートは、学生が応募できるハッカソン、ビジネスコンテスト、アクセラレーションプログラムを、締切の近い順に探せる無料のサイトです。', 'Magic Challenge Sheet is a free site for finding hackathons, business contests and accelerator programs open to students, sorted by deadline.'],
    role: ['制作', 'Creator'],
    credit: ['坊田裕磨（やづや）が制作し、代表を務める名大アントレ部「NueStar」で公開しています。', 'Made by Yuma Boda (yaduya) and published by NueStar, the Nagoya University entrepreneurship club Yuma leads.'],
    body: [
      ['募集ページのURLを入れると、AIが日程や賞金、応募できる人を読み取って一覧に加えます。種別や難易度で絞り込めるほか、「書類選考だけのコンペ」のように言葉でも探せます。', 'Enter the URL of a contest and AI reads the dates, prizes and who can apply, then adds it to the list. You can filter by type and difficulty, or search in your own words.'],
      ['難易度は、賞金、主催の規模、応募対象、選考の重さから4段階で示します。カレンダーでも見られ、ClaudeなどのAIにつなぐと、会話の中でコンテストを探せます。', 'Difficulty has four levels, based on the prize, the size of the organizer, who can apply and how demanding the selection is. There is a calendar view, and you can connect an AI such as Claude to look for contests in a conversation.'],
    ],
    awards: [],
    url: 'https://nuestar.app/competitions',
    org: {
      name: 'NueStar',
      url: 'https://nuestar.app',
      body: [
        ['NueStar（Nagoya University Entrepreneurship Station for R）は、名大起業部・アントレ部として活動する、名古屋大学発の学生コミュニティです。坊田裕磨が代表を務めています。', 'NueStar (Nagoya University Entrepreneurship Station for R) is a student community from Nagoya University that serves as its entrepreneurship club. Yuma Boda leads it.'],
        ['ビジネスコンテスト、ハッカソン、起業に挑戦したい学生が、Discordで情報や経験を共有しています。学年や学部を問わず、起業の経験やアイデアがなくても参加できます。', 'Students who want to try business contests, hackathons or starting a company share information and experience on Discord. Anyone can join, whatever their year or faculty, even without experience or an idea.'],
        ['「ハッカソンやビジコンの情報は、どこで手に入れるのか」と聞かれたことが始まりでした。口コミに頼りがちな挑戦の機会を、すべての学生に届けることを目指しています。', 'It began with a question: where do you find out about hackathons and business contests? NueStar aims to bring opportunities that usually spread by word of mouth to every student.'],
      ],
    },
    sources: [
      { label: ['NueStarの公式サイト', 'NueStar official site (Japanese)'], url: 'https://nuestar.app' },
      { label: ['AIから使う方法', 'How to use it from an AI assistant (Japanese)'], url: 'https://nuestar.app/ai' },
    ],
  },
  {
    slug: 'vivant-tv',
    name: 'VIVANT.TV',
    tagline: ['ドラマ『VIVANT』の報告書を作れる非公式ファンサイト', 'An unofficial fan site for the drama VIVANT'],
    summary: ['VIVANT.TVは、ドラマ『VIVANT』に登場する「任務成果報告」の画面で、自分の報告書を作れる非公式のファンサイトです。無料で、登録は要りません。', 'VIVANT.TV is an unofficial fan site where you write your own report on the mission report screen from the Japanese drama VIVANT. It is free, with no sign-up.'],
    role: ['すべて（企画・デザイン・開発・運営）', 'Everything: planning, design, development and operation'],
    credit: ['坊田裕磨（やづや）が開発し、SEOとAIO（AI検索への最適化）にも取り組んでいます。', 'Built by Yuma Boda (yaduya), who also works on its SEO and AI search optimization.'],
    body: [
      ['5つの項目を書くと、劇中の画面のような報告書ができあがり、画像やリンクでSNSに投稿できます。別班証明書メーカーや、言葉が字幕になる「作戦室」もあります。', 'Fill in five fields to get a report that looks like the one in the drama, then share it as an image or a link. There is also a certificate maker and a room that turns your words into subtitles.'],
      ['書いた報告はブラウザの中にだけ保存し、サーバーには送りません。', 'Reports are kept only in your browser and never sent to a server.'],
    ],
    sections: [
      { title: ['SEO対策', 'SEO'], items: [
        ['検索されやすい疑問ごとにページを分けています。「別班とは」、報告書の書き方、例文集、用語集などです。', 'A separate page for each question people search for, such as what the Beppan is, how to write a report, examples and a glossary.'],
        ['ページごとに題名、説明文、正規URL、SNS用の画像を用意しています。', 'Each page has its own title, description, canonical URL and share image.'],
        ['サイト、アプリ、よくある質問の内容を、構造化データ（JSON-LD）で検索エンジンに伝えています。', 'Structured data (JSON-LD) tells search engines about the site, the app and its FAQ.'],
        ['画像つきのサイトマップとRSSで、新しいページを知らせています。', 'A sitemap with images and an RSS feed announce new pages.'],
      ] },
      { title: ['AIO対策', 'AI search optimization'], items: [
        ['AI向けの案内「llms.txt」に、サイトの要約と全ページの説明をまとめています。', 'An llms.txt file gives AI a summary of the site and a description of every page.'],
        ['AIが引用しやすいように、よくある質問に短く言い切る形で答えています。', 'The FAQ answers in short, direct sentences that AI can quote.'],
        ['非公式サイトであることと公式の案内先を明記し、解説には出典を付けて、誤って伝わらないようにしています。', 'To avoid being misquoted, it states that it is unofficial, points to the official pages and cites sources in its articles.'],
      ] },
    ],
    awards: [],
    url: 'https://vivant.tv/',
    sources: [
      { label: ['このサイトについて（VIVANT.TV）', 'About VIVANT.TV (Japanese)'], url: 'https://vivant.tv/about' },
      { label: ['VIVANT.TVのllms.txt', 'llms.txt of VIVANT.TV (Japanese)'], url: 'https://vivant.tv/llms.txt' },
    ],
  },
  {
    slug: 'anima-link',
    name: 'Anima Link',
    tagline: ['動物と話しながら旅をするアプリ', 'Travel while talking with animals'],
    summary: ['Anima Linkは、動物とAIで話しながら、行き先を決めない旅を楽しむアプリです。全国学生対抗SFプロトタイピングハッカソン2024で、優勝とプログラミング賞を受賞しました。', 'Anima Link is an app for journeys without a destination, led by animals you talk with through AI. It won 1st place and the Programming Award at the National Student Sci-Fi Prototyping Hackathon 2024.'],
    team: ['Diverse Drivers', 'Diverse Drivers'],
    credit: ['坊田裕磨（やづや）がチーム「Diverse Drivers」で開発しました。', 'Built by Yuma Boda (yaduya) in the team Diverse Drivers.'],
    body: [
      ['人と動物が言葉を交わせるようになった未来を想像して作りました。速さや効率よりも、思いがけない出会いのある「目的のない旅」を届けます。', 'It imagines a future where people and animals can talk. Instead of speed and efficiency, it offers a journey with no goal and unexpected encounters.'],
      ['地図から近くの動物を選んで乗り、旅の途中で乗り換えることもできます。会話には生成AIのGeminiを使い、動物の性格に合わせた返事をします。', 'Pick a nearby animal on the map and ride along, changing animals on the way. Conversations use Gemini, with replies that fit each animal\'s character.'],
      ['名古屋テレビ（メ〜テレ）が主催する、2泊3日のハッカソンで開発しました。テーマは「モビリティ×アドベンチャー」です。', 'It was made at a three-day hackathon hosted by Nagoya TV, on the theme of mobility and adventure.'],
    ],
    awards: [
      { date: '2024.9', event: ['全国学生対抗SFプロトタイピングハッカソン 2024', 'National Student Sci-Fi Prototyping Hackathon 2024'], result: ['優勝・プログラミング賞', '1st place, Programming Award'], url: 'https://www.nagoyatv.com/hackathon-electricsheep/archive2024/' },
    ],
    url: 'https://mobility-adventure.shakenokiri.me/search',
    githubUrl: 'https://github.com/Shakenokirimi12/mobility-adventure',
    videos: [{ id: '0MBiu5qA5So', title: ['ハッカソンのアフタームービー（2024年）', 'Hackathon after-movie (2024, Japanese)'] }],
    sources: [
      { label: ['ハッカソンの結果（メ〜テレ）', 'Hackathon results by Nagoya TV (Japanese)'], url: 'https://www.nagoyatv.com/hackathon-electricsheep/archive2024/' },
    ],
  },
  {
    slug: 'planty',
    name: 'planty',
    tagline: ['思い出を花として地球に植えるサービス', 'Plant your memories on the globe as flowers'],
    summary: ['plantyは、3Dの地球儀に思い出を「花」として植え、世界中の人と分かち合うサービスです。全国学生対抗SFプロトタイピングハッカソン2025で、デザイン賞を受賞しました。', 'planty is a service for planting memories as flowers on a 3D globe and sharing them with people around the world. It won the Design Award at the National Student Sci-Fi Prototyping Hackathon 2025.'],
    credit: ['坊田裕磨（やづや）がチームで開発しました。', 'Built by Yuma Boda (yaduya) as part of a team.'],
    body: [
      ['地球儀の好きな場所に花を植えると、その土地での思い出を残せます。ほかの人が植えた花をたどって、知らない誰かの思い出に出会うこともできます。', 'Plant a flower anywhere on the globe to keep a memory of that place, or follow flowers planted by others to find their memories.'],
      ['スマートフォンのカメラをかざすと、植えた思い出がARの立体で現れます。', 'Point a phone camera and the memory appears in AR.'],
      ['地球儀はThree.jsで描き、思い出と花のデータはCloudflare WorkersとD1で管理しています。', 'The globe is drawn with Three.js, and memories and flowers are stored with Cloudflare Workers and D1.'],
    ],
    awards: [
      { date: '2025.9', event: ['全国学生対抗SFプロトタイピングハッカソン 2025', 'National Student Sci-Fi Prototyping Hackathon 2025'], result: ['デザイン賞', 'Design Award'], url: 'https://www.nagoyatv.com/hackathon-electricsheep/archive2025/' },
    ],
    url: 'https://planty.shakenokiri.me/',
    githubUrl: 'https://github.com/Happass/planty',
    videos: [{ id: 'aelVuOGQcYM', title: ['ハッカソンの特別番組（2025年）', 'TV program about the hackathon (2025, Japanese)'] }],
    sources: [
      { label: ['ハッカソンの公式ページ（メ〜テレ）', 'Hackathon page by Nagoya TV (Japanese)'], url: 'https://www.nagoyatv.com/hackathon-electricsheep/archive2025/' },
    ],
  },
  {
    slug: 'sudo',
    name: 'SUDO',
    tagline: ['数学講師のための動画生成アプリ', 'A video generator for math teachers'],
    summary: ['SUDOは、教えたいことを言葉で伝えると、数式が動く解説動画をAIが作るアプリです。JPHACKS 2025で、審査員特別賞やJPHACKS Innovator認定など5つの賞を受けました。', 'SUDO is an app that turns a math teacher\'s words into an explainer video with moving equations. It received five honors at JPHACKS 2025, including the Special Jury Award and JPHACKS Innovator.'],
    team: ['あにます！', 'あにます！ (Animasu)'],
    credit: ['坊田裕磨（やづや）がチーム「あにます！」で開発しました。', 'Built by Yuma Boda (yaduya) in team Animasu.'],
    body: [
      ['塾で数学を教える中で、式の意味が分からないまま丸暗記してしまう生徒を多く見たことが、開発のきっかけです。', 'It began with teaching math at a cram school and seeing many students memorize formulas without understanding them.'],
      ['教える順番や強調したいところ、生徒のつまずきを普段の言葉で伝えると、その意図に沿った動画ができます。紙や黒板では伝えにくい図形の変形や関数の動きを、授業や個別の質問にすぐ使えます。', 'Describe the order, the points to stress and where students get stuck, and it makes a video to match. Shapes and functions that are hard to show on paper can be used right away in class or for individual questions.'],
    ],
    sections: [
      { title: ['技術の工夫', 'How it works'], items: [
        ['AIエージェントが、数学アニメーション用のライブラリ「Manim」のコードを書き、検査、実行、エラーの修正までを自動で繰り返します。', 'An AI agent writes code for Manim, a math animation library, then checks it, runs it and fixes errors on its own.'],
        ['生成されたコードは、実行する前に危険な処理がないかを確かめます。', 'Generated code is checked for dangerous operations before it runs.'],
        ['編集では変わる部分だけを書き換え、速さと費用を抑えています。', 'Edits rewrite only the parts that change, which keeps it fast and inexpensive.'],
        ['意味の近い動画を検索して、ほかの人が作った動画も活用できます。', 'Search finds videos with a similar meaning, so videos made by others can be reused.'],
      ] },
    ],
    awards: [
      { date: '2025.12', event: ['技育博 2025 vol.5', 'Geekhaku 2025 vol.5'], result: ['WingArc1st賞・CARTA賞', 'WingArc1st Award, CARTA Award'], url: 'https://geek.supporterz.jp/geekhaku/2025' },
      { date: '2025.11', event: ['JPHACKS 2025 Award Day', 'JPHACKS 2025 Award Day'], result: ['審査員特別賞・JPHACKS Innovator認定', 'Special Jury Award, JPHACKS Innovator'], url: 'https://jphacks.com/2025/result/innovator/' },
      { date: '2025.11', event: ['JPHACKS 2025 企業賞', 'JPHACKS 2025 company awards'], result: ['CyberAgent賞・ハウテレビジョン賞', 'CyberAgent Award, Howtelevision Award'], url: 'https://jphacks.com/2025/result/company/' },
      { date: '2025.10', event: ['JPHACKS 2025 Hack Day 名古屋会場', 'JPHACKS 2025 Hack Day Nagoya'], result: ['パソナ賞', 'Pasona Award'], url: 'https://jphacks.com/2025/hackday/ng/' },
    ],
    githubUrl: 'https://github.com/jphacks/ng_2501',
    videos: [
      { id: 'iyhTQFKciaY', title: ['SUDOの紹介動画', 'SUDO introduction (Japanese)'] },
      { id: 'piaNsc6ilBI', title: ['JPHACKS 2025 Award Dayのインタビュー', 'Interview at JPHACKS 2025 Award Day (Japanese)'] },
    ],
    sources: [
      { label: ['JPHACKS Innovatorと審査員特別賞の一覧', 'JPHACKS Innovators and Special Jury Awards (Japanese)'], url: 'https://jphacks.com/2025/result/innovator/' },
      { label: ['JPHACKS 2025 企業賞の一覧', 'JPHACKS 2025 company awards (Japanese)'], url: 'https://jphacks.com/2025/result/company/' },
    ],
  },
  {
    slug: 'mrstudy',
    name: 'MRSTUDY / WebStudy',
    tagline: ['キャラクターと一緒に勉強するMRアプリ', 'Study with a character in mixed reality'],
    summary: ['MRSTUDYは、キャラクターと通話しながら勉強し、終わったらその日の内容を教えてあげることで復習できる学習アプリです。WebアプリとMRグラスを組み合わせています。', 'MRSTUDY is a study app: you work on a call with a character, then review the day by teaching it what you learned. It combines a web app with mixed-reality glasses.'],
    credit: ['坊田裕磨（やづや）がチームで開発しました。', 'Built by Yuma Boda (yaduya) with a team.'],
    body: [
      ['「友達と一緒に勉強する」体験を、ひとりの部屋でもできるようにしたアプリです。勉強中は、画面の中のキャラクターと通話をつないだまま進めます。', 'It brings the feeling of studying with a friend to a room of your own. While you work, you stay on a call with a character on screen.'],
      ['勉強が終わると、キャラクターから「勉強教えて」とメッセージが届きます。MRグラスをかけると、キャラクターが自分の部屋に現れ、今日の内容を質問してきます。答えるうちに復習になり、続けるほど親密度が上がります。', 'When you finish, the character messages you: “teach me what you studied.” Put on the glasses and it appears in your room and asks about the day. Answering becomes your review, and you grow closer the more you keep at it.'],
      ['Web版では、タイマーで勉強時間を測り、終わったあとに3Dキャラクターと学んだ内容について話せます。', 'In the web version, you time your study session and then talk about what you learned with a 3D character.'],
    ],
    awards: [
      { date: '2025.12', event: ['技育博 2025 vol.5', 'Geekhaku 2025 vol.5'], result: ['WingArc1st賞・サイバーエージェント賞', 'WingArc1st Award, CyberAgent Award'], url: 'https://geek.supporterz.jp/geekhaku/2025' },
      { date: '2025.6', event: ['Hack-1グランプリ 2025', 'Hack-1 Grand Prix 2025'], result: ['日テレ賞', 'Nippon TV Award'], url: 'https://www.iii.u-tokyo.ac.jp/research/20250725report' },
    ],
    githubUrl: 'https://github.com/vyuma/web-mrstudy',
    hideShot: true,
    videos: [{ id: 'CABc6CY4Op0', title: ['MRSTUDYの紹介動画', 'MRSTUDY introduction (Japanese)'] }],
    sources: [
      { label: ['Hack-1グランプリ2025の開催レポート（東京大学 情報学環）', 'Hack-1 Grand Prix 2025 report (University of Tokyo, Japanese)'], url: 'https://www.iii.u-tokyo.ac.jp/research/20250725report' },
    ],
  },
  {
    slug: 'hackathon-support-agent',
    name: 'ハッカソン支援エージェント',
    tagline: ['ハッカソンの開発に伴走するAI', 'AI that works alongside hackathon teams'],
    summary: ['ハッカソン支援エージェントは、アイデア出しから環境構築まで、ハッカソンの開発にAIが伴走するサービスです。技育展2025の決勝大会に登壇しました。', 'Hackathon Support Agent is a service in which AI works alongside a hackathon team, from the first idea to setting up the development environment. It was presented at the Geekten 2025 finals.'],
    team: ['Plannect', 'Plannect'],
    credit: ['坊田裕磨（やづや）がチーム「Plannect」で開発しました。', 'Built by Yuma Boda (yaduya) in team Plannect.'],
    body: [
      ['ハッカソンでは、何をどの順で作るかを決めるだけで時間が過ぎてしまいがちです。このサービスは、短い開発期間を成長の機会に変えることを目指しています。', 'At a hackathon, time slips away just deciding what to build and in what order. This service aims to turn that short period into a chance to grow.'],
      ['アイデアを入力するとAIが質問を返し、答えていくうちに作るものがはっきりします。その内容をもとに、仕様書、タスク、開発環境まで順に用意します。', 'Enter an idea and the AI asks questions that make it clear what you are building. From your answers it prepares the specification, the tasks and the development environment in turn.'],
    ],
    photo: { src: hackathonAgentStage, alt: ['技育展2025の決勝大会で、ハッカソン支援エージェントを発表している様子', 'Presenting Hackathon Support Agent on stage at the Geekten 2025 finals'] },
    sections: [
      { title: ['できること', 'What it does'], items: [
        ['タスク分割：やるべきことと優先順位を、AIが提案します。', 'Task breakdown: AI suggests what to do and in what order.'],
        ['技術の推薦：作りたいものに合う技術をAIが勧めます。', 'Technology advice: AI recommends technology that suits the project.'],
        ['環境構築：コンテナを起動するだけで、開発を始められる設定を作ります。', 'Environment setup: it creates a configuration so that you can start by launching a container.'],
        ['コーディング補助：ディレクトリ構成やサンプルコードを作ります。', 'Coding help: it generates a directory structure and sample code.'],
        ['進行管理：プロジェクトの進み具合を見えるようにします。', 'Project management: it makes progress visible.'],
      ] },
    ],
    awards: [
      { date: '2025.11', event: ['技育展 2025', 'Geekten 2025'], result: ['決勝進出', 'Finalist'], url: 'https://geek.supporterz.jp/geekten/2025' },
      { date: '2025.6', event: ['Tongali ビジネスプランコンテスト 2025', 'Tongali Business Plan Contest 2025'], result: ['SMBC日興証券賞', 'SMBC Nikko Securities Award'], url: 'https://tongali.net/biz-contest2025/#result' },
      { date: '2025.3', event: ['100program 第7期', '100program, 7th cohort'], result: ['優秀AI賞', 'Excellent AI Award'], url: 'https://100program.jp/' },
    ],
    githubUrl: 'https://github.com/vyuma/hackson_support_agent',
    videos: [
      { id: '5c404zSs2Go', start: 12287, title: ['技育展2025 決勝大会での発表', 'Presentation at the Geekten 2025 finals (Japanese)'] },
      { id: '6HOhBb8ToAY', start: 8061, title: ['Tongali ビジネスプランコンテスト2025 決勝での発表', 'Presentation at the Tongali Business Plan Contest 2025 finals (Japanese)'] },
    ],
    sources: [
      { label: ['技育プロジェクトの投稿（X）', 'Post by Geek Project (X, Japanese)'], url: 'https://x.com/geek_pjt/status/1995010262030848115' },
      { label: ['Tongali ビジネスプランコンテスト2025の開催報告', 'Tongali Business Plan Contest 2025 report (Japanese)'], url: 'https://tongali.net/news/contest/25587/' },
    ],
  },
];

export const projectPath = (name: string) => {
  const p = projects.find(x => x.name === name);
  return p && `/products/${p.slug}/`;
};
