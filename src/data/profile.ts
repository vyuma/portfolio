export const profile = {
  name: '坊田裕磨',
  nameOrigin: 'boudayuuma → yadu + ya → yaduya → やづや',
  handle: 'やづや',
  nameEn: 'Yuma Boda',
  reading: 'ぼうだ ゆうま',
  alternateNames: ['やづや', 'ぼうだ ゆうま', 'Yuma Boda', 'bodayuma', 'yaduya'],
  /** 経歴ページ、構造化データ、llms.txt で共通の自己紹介 */
  summary: '坊田裕磨（ぼうだ ゆうま、ハンドルネームはやづや / yaduya）は、名古屋大学大学院 医学系研究科の修士1年で、フルスタックエンジニアです。データ駆動生物学研究室で意思決定系を研究しながら、IPA 未踏アドバンスト事業のイノベータとして、高周波回路をAIで自動設計する「Geneon」を開発しています。物理学習サービス「Physiquest」と名大アントレ部「NueStar」の代表も務めています。',
  affiliation: '名古屋大学大学院 医学系研究科 医科学専攻 修士1年',
  lab: 'データ駆動生物学研究室',
  interests: [
    '機械学習', '人工知能', '哲学', '教育理論', '勉強法',
    'ベイズ統計学', '心理学（ゲーミフィケーション・モチベーション理論）',
    '脳科学（ベイズ脳理論）', '競技プログラミング', 'システムアーキテクチャ',
    '生成AI', 'データサイエンス', 'データマイニング', '数理モデル', '情報理論',
  ],
  organizations: [
    'NueStar（名大アントレ部）代表',
    'Physiquest（物理学教育Webサイト）代表',
    'アプリ開発団体 jack',
    'GDGoC Nagoya',
    'STECH（審査制エンジニアコミュニティ）',
    'TAIR（東海人工知能勉強会）',
    '一般社団法人未踏 会員',
    'MeltingHack ハッカソンコミュニティ',
    'JPHACKS innovator / JPHACKSコミュニティ',
    '100program アラムナイメンター',
    'Acompany Fellow Membership',
    "MIRAI CREATOR'Z",
    '学生アイデアファクトリー2026 実行委員',
    'SparVeX（学生アイデアファクトリー学生団体）',
    '学術サーバー（名大の自主ゼミ団体）創設者',
    '全国自主ゼミサークルの会 現顧問',
    'Google AI 公式学生アンバサダー 2025',
    'Airport（OICX）',
    'Glow Tech Nagoya アラムナイ',
    '北大心理ゼミ / 北大未来開拓倶楽部',
  ],
};

/** 本人のページとして検索エンジンに伝えるもの。画面には出さない */
export const otherProfiles = [
  { label: '未踏名鑑', url: 'https://scrapbox.io/mitou-meikan/%E5%9D%8A%E7%94%B0_%E8%A3%95%E7%A3%A8' },
];

export const nuestar = { name: 'NueStar', url: 'https://nuestar.app' };

/** 所属の一覧でリンクにする団体。名前の先頭で見分ける */
export const linkedOrganizations = [
  nuestar,
  { name: 'Physiquest', url: 'https://www.physiquest.net' },
  { name: 'アプリ開発団体 jack', url: 'https://www.jackapp.jp/' },
  { name: 'GDGoC Nagoya', url: 'https://gdg.community.dev/gdg-on-campus-nagoya-university-nagoya-japan/' },
  { name: 'STECH', url: 'https://stech.jinnen.co.jp/' },
  { name: 'TAIR', url: 'https://adjoining-yuzu-a03.notion.site/TAIR-7116efca02e24f70b74dbf634c40a516' },
  { name: '一般社団法人未踏', url: 'https://www.mitou.org/index.html' },
  { name: 'MeltingHack', url: 'https://melting-hack.tokyo/' },
  { name: 'JPHACKS', url: 'https://jphacks.com/' },
  { name: '100program', url: 'https://100program.jp/' },
  { name: "MIRAI CREATOR'Z", url: 'https://web.mirai-creatorz.com/list' },
  { name: '学生アイデアファクトリー', url: 'https://si-fa.net/' },
  { name: 'Google AI 公式学生アンバサダー', url: 'https://blog.google/intl/ja-jp/feed/google-ai/' },
  { name: '学術サーバー', url: 'https://gakusabanu.github.io/gakusaba/' },
  { name: '北大心理ゼミ / 北大未来開拓倶楽部', url: 'https://miraikaitaku.com/' },
  { name: 'SparVeX', url: 'https://si-fa.net/tag/alumni/' },
  { name: 'Acompany', url: 'https://www.acompany.tech/' },
  { name: 'Glow Tech Nagoya', url: 'https://www.city.nagoya.jp/jigyou/sangyou/1026688/1026777/1034544/1026783.html' },
  { name: 'Airport', url: 'https://x.com/Airport25973138' },
  { name: '全国自主ゼミサークルの会', url: 'https://sites.google.com/view/national-academic-circles/' },
];

export const socials = [
  { id: 'x', label: 'X（旧Twitter）', account: '@yaduya2', url: 'https://x.com/yaduya2' },
  { id: 'github', label: 'GitHub', account: 'vyuma', url: 'https://github.com/vyuma' },
  { id: 'qiita', label: 'Qiita', account: 'vyuma', url: 'https://qiita.com/vyuma' },
  { id: 'linkedin', label: 'LinkedIn', account: 'Yuma Boda', url: 'https://www.linkedin.com/in/yuma-boda-4821b02b8/' },
  { id: 'facebook', label: 'Facebook', account: '坊田裕磨', url: 'https://www.facebook.com/profile.php?id=61568847274162' },
] as const;
