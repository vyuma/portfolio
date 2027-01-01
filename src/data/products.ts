import type { ImageMetadata } from 'astro';
import piiin from '../assets/products/piiin.jpg';
import poietra from '../assets/products/poietra.jpg';
import tokenwar from '../assets/products/tokenwar.jpg';
import physiquest from '../assets/products/physiquest.jpg';
import planty from '../assets/products/planty.jpg';
import sudo from '../assets/products/sudo.png';
import mrstudy from '../assets/products/mrstudy.jpg';
import hackathonAgent from '../assets/products/hackathon-agent-stage.jpg';
import challengeSheet from '../assets/products/challenge-sheet.jpg';
import vivant from '../assets/products/vivant.jpg';

export interface Product {
  name: string;
  description: string;
  awards: string[];
  image?: ImageMetadata;
  /** 画像があっても、トップページには載せない */
  notOnTop?: boolean;
  /** 画面が暗いプロダクトは、明るい台紙の上に載せて見せる */
  matted?: boolean;
  /** 公開中のサイト */
  url?: string;
  githubUrl?: string;
  /** 担当・関わり方 */
  role?: string;
}

export const products: Product[] = [
  {
    name: 'PiiiN',
    description: '背筋を伸ばすと「ピーン」と鳴り、ピンアナゴが集まる姿勢改善アプリ。Web、macOS、Windows、iPhoneで動きます。',
    awards: ['技育展 2026 準優勝・CyberAgent賞・Works Human Intelligence賞', 'Hack-1グランプリ 2026 オンライン枠 グランプリ・オーディエンス賞', 'グッドデザイン・ニューホープ賞 入選', '技育博 2026 vol.2 CARTA HOLDINGS賞', 'GMO DESIGN AWARD 2026 入選'],
    image: piiin,
    url: 'https://www.piiin.app/',
    githubUrl: 'https://github.com/vyuma/posture-app',
    role: 'PM',
  },
  {
    name: 'Poietra',
    description: 'AIへの指示と手作業の編集を行き来しながら、友人と同じ画面で動画を作れるモーションスタジオ。',
    awards: ['OpenAI Codex Student Builder Fest 2026 優勝', 'U-22プログラミング・コンテスト 経済産業省\u200b商務情報政策局長賞'],
    image: poietra,
    matted: true,
    url: 'https://poietra.com',
  },
  {
    name: 'Physiquest',
    description: 'アニメーションと教科書攻略、掲示板で、物理学を体感しながら学べる無料のプラットフォーム。',
    awards: ['Tongali アイディアピッチコンテスト 3冠（優秀賞・海外チャレンジ賞・野村證券賞）', 'Tongali インド研修 ピッチコンテスト 1st place', 'LINEヤフー Open Hack U 最優秀賞・Happy Hacking賞', '100program Social Impact賞', '技育博 DeNA賞・CARTA賞', 'Hack with AI 優秀賞', 'JStarX スタンフォードコース 国内プログラム採択'],
    image: physiquest,
    url: 'https://www.physiquest.net/planets',
    githubUrl: 'https://github.com/vyuma/physiquest_animation_generator',
    role: '代表',
  },
  {
    name: '魔法のチャレンジシート',
    description: '学生が応募できるハッカソンやビジコンを、締切の近い順に探せるサイト。URLを入れるとAIが日程や賞金を読み取ります。名大アントレ部「NueStar」で公開しています。',
    awards: [],
    image: challengeSheet,
    matted: true,
    url: 'https://nuestar.app/competitions',
    role: '制作',
  },
  {
    name: 'TOKEN WAR 2026',
    description: 'Claude CodeやCodexで1年に使ったトークン数を診断し、ポスターとランキングにするサイト。',
    awards: [],
    image: tokenwar,
    url: 'https://tokenwar.vivant.tv/',
    role: '開発協力',
  },
  {
    name: 'VIVANT.TV',
    description: 'ドラマ『VIVANT』の「任務成果報告」画面で自分の報告書を作れる、非公式ファンサイト。',
    awards: [],
    image: vivant,
    matted: true,
    url: 'https://vivant.tv/',
  },
  {
    name: 'planty',
    description: '地球儀に思い出を「花」として植え、世界中の人と分かち合うサービス。',
    awards: ['SFプロトタイプハッカソン 2025 デザイン賞'],
    image: planty,
    notOnTop: true,
    url: 'https://planty.shakenokiri.me/',
  },
  {
    name: 'SUDO',
    description: '教えたいことを言葉で伝えると、数式が動く解説動画をAIが作る、数学講師のためのアプリ。',
    awards: ['JPHACKS 2025 審査員特別賞・innovator認定・CyberAgent賞・ハウテレビジョン賞・パソナ賞', '技育博 WingArc1st賞・CARTA賞'],
    image: sudo,
    notOnTop: true,
    matted: true,
    githubUrl: 'https://github.com/jphacks/ng_2501',
  },
  {
    name: 'ハッカソン支援エージェント',
    description: 'アイデア出しから技術選定、進行管理まで、ハッカソンの参加者に伴走するAIエージェント。チーム「Plannect」で開発しました。',
    awards: ['Tongali ビジネスプランコンテスト2025 SMBC日興証券賞', '100program 優秀AI賞', '技育展 2025 決勝進出'],
    image: hackathonAgent,
    notOnTop: true,
    githubUrl: 'https://github.com/vyuma/hackson_support_agent',
  },
  {
    name: 'MRSTUDY / WebStudy',
    description: 'ポンコツなAI受験生に教えて育てることで、自分の理解が深まる学習アプリ。',
    awards: ['Hack1グランプリ 日テレ賞', '技育博 WingArc1st賞・サイバーエージェント賞'],
    image: mrstudy,
    notOnTop: true,
    githubUrl: 'https://github.com/vyuma/web-mrstudy',
  },
  {
    name: 'MathGirl',
    description: '3Dキャラクターの「アリス」と声で会話しながら勉強を進められる学習サポートアプリ。',
    awards: ['技育博 2026 vol.1 CARTA HOLDINGS賞'],
    githubUrl: 'https://github.com/vyuma/mathgirl',
  },
  {
    name: 'Anima Link',
    description: '地図で見つけた動物とAIで話しながら、行き先を決めない旅を楽しむアプリ。',
    awards: ['SFプロトタイプハッカソン 2024 優勝・プログラミング賞'],
    url: 'https://mobility-adventure.shakenokiri.me/search',
  },
  {
    name: 'ねむりチャット',
    description: '「ねむりちゃん」と文字や音声で話せるチャットアプリ。v3まで作り続けています。',
    awards: [],
    githubUrl: 'https://github.com/vyuma/nemurichat-v2',
  },
  {
    name: 'Carm Engineer',
    description: 'ITエンジニアの働きすぎをAIで検知し、健康管理を助けるアプリ。',
    awards: ['JPHACKS 2023 BFTスポンサー賞'],
    githubUrl: 'https://github.com/jphacks/NG_2309',
  },
  {
    name: 'I-arm',
    description: 'ロボットによる義手。',
    awards: ['Tongali ビジネスプランコンテスト2026 tongali賞 3位・海外チャレンジ賞', 'STAPS 優秀賞'],
    role: 'メンバー',
  },
];
