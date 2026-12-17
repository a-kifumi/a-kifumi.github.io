(function (g) {
// Business catalog data (classic script: works from file:// and GitHub Pages).
// - Every product here is already listed on /ja/ or the 3D top page (verified 2026-12-11),
//   except AgriLens: a hackathon MVP (status 'prototype'), verified from its public repo,
//   the owner's Zenn article and demo video; Revisit. (status 'prototype': pre-release,
//   mock-data screens, no public URL) and Seihon (status 'upcoming': LP public, service not
//   launched yet), both added 2026-12-17 at the owner's request; and Routrait (published on
//   the App Store 2026-12-17).
//   Mind Loop Reset is intentionally left out of this page (owner's request).
// - currentFeaturesJa = what the published product does today.
// - businessApplicationsJa = proposals only (not deployments). Never add metrics,
//   customer names or testimonials without evidence.
// - Images reuse /images/preview-3d/ (same origin). Folder thumbnails live in
//   business/assets/thumbs/<thumb>.webp (300x400 crops of the first screenshot).

const IMG = '../images/preview-3d/';
const app = (dir, alt) => [1, 2, 3, 4].map(i => ({ src: `${IMG}${dir}/app-${i}.jpg`, alt: `${alt}の画面 ${i}`, width: 460, height: 999 }));
const site = (dir, alt, width, height) => [{ src: `${IMG}${dir}/site.jpg`, alt: `${alt}のWebサイト画面`, width, height }];
const yt = (id, title, aspect = '9 / 16') => ({ youtubeId: id, title, aspect });

const projects = [
  {
    id: 'routrait', title: 'Routrait', kind: 'iOSアプリ', thumb: 'routrait', status: 'published',
    headlineJa: '毎日の移動記録を、続けたくなる形に。',
    summaryJa: '歩いた軌跡を自動で記録し、育つ絵画にするアプリ',
    currentFeaturesJa: [
      'GPSで歩いた軌跡を記録（手動・自動記録、一時停止・再開、バックグラウンド対応）',
      '地図上で歩いた軌跡や訪れた頻度を確認',
      '歩いた軌跡が毎日少しずつ育つ絵画になり、画風を選べる',
      'ウィジェットで育てている絵画を表示',
      'GPXの入出力、端末内での画像生成とローカル保存',
    ],
    businessApplicationsJa: [
      '巡回・点検・配送ルートの自動記録と、訪問漏れの見える化',
      '営業や現場スタッフの移動実績を、日報に手入力せず残す仕組み',
      '歩数や散歩を楽しく続けられる、従業員向けの健康づくり施策',
      '位置情報は端末内保存を基本にし、共有範囲は業務に合わせて設計（運用ルールの合意が前提）',
    ],
    technologyJa: ['iOSネイティブ（SwiftUI）', 'Core Location / Core Motion による記録', 'WidgetKit、GRDB（SQLite）'],
    screenshots: [
      { src: 'assets/projects/routrait/app-1.webp', alt: 'Routraitの画面。歩いた軌跡が額装された絵画になっている', width: 460, height: 999 },
      { src: 'assets/projects/routrait/app-2.webp', alt: 'Routraitの自動記録の画面。歩いた距離や日数と育っている絵画', width: 460, height: 999 },
      { src: 'assets/projects/routrait/app-3.webp', alt: 'Routraitの地図画面。歩いた軌跡を地図上で確認できる', width: 460, height: 999 },
      { src: 'assets/projects/routrait/app-4.webp', alt: 'Routraitの画廊画面。歩いた日々の絵画が並ぶ', width: 460, height: 999 },
    ],
    links: [{ label: 'App Store', href: 'https://apps.apple.com/ja/app/routrait-walking-route-art/id6842532239' }],
  },
  {
    id: 'agrilens', title: 'AgriLens', kind: 'Webアプリ（試作）', thumb: 'agrilens', status: 'prototype',
    headlineJa: '衛星データとAIで、ベテランの勘を誰にでも。',
    summaryJa: '衛星データで農地を分析し、AIが助言する',
    statusNoteJa: '第2回 Zenn AI Agent Hackathon 提出作品のMVP（デモ版）。一般公開のサービスではありません。',
    currentFeaturesJa: [
      '地図上で圃場（区画）を描いて登録・管理',
      '衛星画像から植生指標（NDVI・NDMI・NDRE）を算出し、作物の状態を色分け表示',
      '分析結果をもとに、水やり・施肥などの判断をAIエージェントが助言',
      'ブラウザ上のチャットで、自然な言葉で相談できる',
      '時系列の可視化とCSVエクスポート',
    ],
    businessApplicationsJa: [
      '農業法人・JAなどでの圃場の見回り優先度づけや、生育状況の記録',
      '衛星・ドローン・センサーのデータをAIが読み解き、現場担当者に判断材料を返す仕組み',
      'ベテランの判断基準をデータとAIで共有し、新人教育や引き継ぎを支援',
      '農業以外にも、山林・太陽光発電所・広い敷地などの遠隔モニタリングに応用（データの精度・頻度は対象ごとに検証が必要）',
    ],
    technologyJa: [
      '衛星データ：Google Earth Engine',
      'AI：Vertex AI 経由の Gemini / Gemma（モデル切り替え可）',
      '地図：Leaflet.js、バックエンド：Node.js + Express（Cloud Run）',
    ],
    screenshots: [
      { src: 'assets/projects/agrilens/app-1.jpg', alt: 'AgriLensの圃場分析画面。衛星画像上で選んだ区画をNDVIで色分け表示している', width: 800, height: 496 },
      { src: 'assets/projects/agrilens/app-2.jpg', alt: 'AgriLensのシステム構成図。Webアプリ、Node.js（Cloud Run）、Google Earth Engine、Vertex AI の連携', width: 800, height: 651 },
    ],
    video: yt('XBkav1HUccA', '農地AIエージェント AgriLens MVP紹介', '16 / 9'),
    links: [
      { label: 'Zennの解説記事', href: 'https://zenn.dev/service/articles/b1095e5acb32c9' },
      { label: 'GitHub', href: 'https://github.com/a-kifumi/agrilens-zenn' },
    ],
  },
  {
    id: 'onvault', title: 'OnVault', kind: 'iOSアプリ', thumb: 'onvault', status: 'published',
    headlineJa: '紙の資料を、クラウドに送らず検索できる。',
    summaryJa: 'オフラインOCR・保存・検索',
    currentFeaturesJa: ['端末内でOCRを行い、文書をスキャン・保存', '保存した文書をテキストで検索', 'クラウドへ送信しない完全オフライン動作'],
    businessApplicationsJa: ['紙の契約書や点検記録から、必要な情報をすぐ探す仕組み', '社外に出せない資料を端末内で扱う検索ツール', '組織での共有やアクセス制御などは、要件に応じて別途設計します'],
    technologyJa: ['iOSネイティブ（オンデバイスOCR）', 'ローカル保存と全文検索'],
    screenshots: app('onvault', 'OnVault'),
    video: yt('ka8p9WC1lAU', 'オフライン特化型OCRアプリ紹介動画'),
    links: [{ label: '公式サイト', href: 'https://onvault.mjo.app/' }, { label: 'App Store', href: 'https://apps.apple.com/us/app/onvault-offline-ocr-search/id6759666838' }],
  },
  {
    id: 'houji-tool', title: '法事の道具箱', kind: 'Webツール', thumb: 'houji-tool', status: 'published',
    headlineJa: '業界固有のルールを、ソフトウェアに落とし込む。',
    summaryJa: '法要日程の計算・案内・出欠・定型書類の出力',
    currentFeaturesJa: ['法要日程の計算（命日から四十九日・年回忌を算出）', '案内・出欠（RSVP）管理・進行表の作成', '定型書類の出力（PDF / ICS / CSV）'],
    businessApplicationsJa: ['建設業の点検期限管理', '製造業の納期計算', '専門サービス業の定型書類作成'],
    technologyJa: ['ブラウザで動くWebアプリ', 'PDF / ICS / CSV 生成'],
    screenshots: site('houji-tool', '法事の道具箱', 640, 967),
    links: [{ label: '公式サイト', href: 'https://houji-tool.mjo.app/' }],
  },
  {
    id: 'houji-app', title: '法事管理アプリ', kind: 'iOSアプリ', thumb: 'houji-app', status: 'published',
    headlineJa: '期限と予定を、自動で計算して通知する。',
    summaryJa: '回忌法要の日付計算・通知・管理',
    currentFeaturesJa: ['命日から四十九日・一周忌などを自動計算', '故人登録と法事カレンダー', '通知による見落とし防止'],
    businessApplicationsJa: ['契約更新・定期点検など、期限のある予定の自動計算と通知', '業界特有の予定管理を、スマートフォンアプリとして提供'],
    screenshots: app('houji-app', '法事管理アプリ'),
    links: [{ label: '公式サイト', href: 'https://houji.mjo.app/' }, { label: 'App Store', href: 'https://apps.apple.com/jp/app/id6751766465' }],
  },
  {
    id: 'kasane', title: 'KASANE', kind: 'iOSアプリ', thumb: 'kasane', status: 'published',
    headlineJa: '複数の作業時間を、同時に見える化する。',
    summaryJa: '複数タイマーと日々の習慣管理',
    currentFeaturesJa: ['複数のタイマーを並行して管理', 'デイリーカードで日々の習慣を記録', '決まった時刻に縛られない習慣管理'],
    businessApplicationsJa: ['複数工程の作業時間の管理（調理・清掃・検査など）', '現場スタッフのルーティン実施のチェック'],
    screenshots: app('kasane', 'KASANE'),
    video: yt('Y4_GtPUDpgo', '習慣系マルチタイマーアプリ「KASANE」紹介動画'),
    links: [{ label: '公式サイト', href: 'https://kasane-lp.akifumi.workers.dev/' }, { label: 'App Store', href: 'https://apps.apple.com/jp/app/kasane-habit-multi-timer/id6772861577' }],
  },
  {
    id: 'revisit', title: 'Revisit.', kind: 'Webアプリ（開発中）', thumb: 'revisit', status: 'prototype',
    headlineJa: '顧客台帳から、今日まわる訪問先と順路をつくる。',
    summaryJa: '設備保守会社向けのルート営業計画',
    statusNoteJa: '設備販売・保守会社向けに開発中の営業支援SaaS（MVP）。画面は架空データによる試作版で、一般公開前です。',
    currentFeaturesJa: [
      '顧客台帳（Excel / CSV）を取り込み、点検時期・契約更新・見積後のフォローなどの営業機会を洗い出す',
      '確定アポ・昼休憩・帰社時刻を守りながら、1日の訪問計画と順路を自動で作成し、地図と時系列で表示',
      '訪問先ごとに「前回点検から何日たったか」などの訪問理由を表示',
      'スマートフォンで次の訪問先の確認、外部ナビの起動、訪問結果の記録',
      '週表示のカレンダーで予定を動かし、キャンセルや空き時間には近くの候補を提案',
    ],
    businessApplicationsJa: [
      '空調・ポンプ・フォークリフトなど、設備を保守する会社の巡回営業',
      '定期点検・メンテナンス訪問のスケジュールと順路づくり',
      '配送・検針・訪問サービスなど、移動を伴う現場業務の1日の計画（守るべき条件は業務ごとに設計が必要）',
      'ベテラン営業の「次に行くべき先」の判断基準を、タグとルールで共有',
    ],
    technologyJa: [
      'PC・スマートフォン対応のWebアプリ（PWA）',
      '地図：MapLibre GL（国土地理院のベクトルタイルを加工した3D表示）',
      'React / TanStack Router、Hono + oRPC、Cloudflare Workers + D1',
    ],
    screenshots: [
      { src: 'assets/projects/revisit/app-1.jpg', alt: 'Revisit.の「今日の営業計画」画面。自動で作られた6件の訪問計画とその理由を左に、地図上の順路を右に表示している', width: 1200, height: 750 },
      { src: 'assets/projects/revisit/app-2.jpg', alt: 'Revisit.のルート計画画面。訪問の順番・時刻・訪問理由を並べ替えながら、地図で順路を確認できる', width: 1200, height: 750 },
      { src: 'assets/projects/revisit/app-3.jpg', alt: 'Revisit.の週表示カレンダー。確定アポと仮予定を区別して表示している', width: 1200, height: 750 },
    ],
    links: [],
  },
  {
    id: 'seihon', title: 'Seihon', kind: 'Webサービス', thumb: 'seihon', status: 'upcoming',
    headlineJa: '書きためた記事や動画を、出版できる一冊に。',
    summaryJa: 'ブログやYouTubeから、Kindle本の原稿と表紙を作成',
    statusNoteJa: 'サービス開始に向けて準備中です。紹介サイトは公開しています。',
    currentFeaturesJa: [
      'note・ブログ・YouTubeのURLやメモから、目次と章立てを作成',
      'AIで全章の原稿を執筆・修正し、Kindle出版用の電子書籍（EPUB）と表紙を書き出す',
      '縦書きのプレビューと、出版前の形式チェック',
      'デスクトップ版エディターで、書き出したEPUBを直接編集',
    ],
    businessApplicationsJa: [
      '社内ブログ・勉強会の動画・マニュアルを、一冊の手引き書や研修資料にまとめる',
      '専門家・講師の発信を、書籍として顧客に届ける',
      '散らばった文章を構成し直し、決まった形式のファイルに仕上げる文書作成の自動化',
    ],
    technologyJa: [
      'React + Vite、Hono（Node.js）',
      'AI：OpenAI / Anthropic / Gemini のAPIを切り替えて利用',
      'EPUB生成と表紙画像の書き出し、Tauri製のデスクトップエディター',
    ],
    screenshots: site('seihon', 'Seihon', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://seihon.jso.app/' }],
  },
  {
    id: 'json-bay', title: 'JSON Bay', kind: 'Webツール', thumb: 'json-bay', status: 'published',
    headlineJa: 'システム間のデータ変換を、ブラウザで完結。',
    summaryJa: 'JSON整形・検証、CSV/YAML/XLSX変換',
    currentFeaturesJa: ['JSONの整形・バリデーション', 'CSV / YAML / XLSX との相互変換', 'ブラウザ内で動作'],
    businessApplicationsJa: ['Excel・CSVと業務システム間のデータ変換', '取込前の入力データ検証', 'システム間連携の補助ツール'],
    screenshots: site('json-bay', 'JSON Bay', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://jso.app/ja' }],
  },
  {
    id: 'hanrei', title: '判例ひろば', kind: 'Webサイト', thumb: 'hanrei-hiroba', status: 'published',
    headlineJa: '専門的な情報を、探しやすく整理する。',
    summaryJa: '判例を争点・転機・学びで整理したDB',
    currentFeaturesJa: ['判例を争点・転機・学びの観点で要約', '一般の人にもわかりやすい形で掲載するデータベース'],
    businessApplicationsJa: ['社内規程・商品情報・技術資料の構造化と検索サイト化', '専門知識を顧客向けにわかりやすく発信するサイト'],
    screenshots: site('hanrei-hiroba', '判例ひろば', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://hanrei-hiroba.com/' }],
  },
  {
    id: 'bookleaf', title: 'Book Leaf', kind: 'iOSアプリ', thumb: 'bookleaf', status: 'published',
    headlineJa: '紙のページを、検索できるデータに。',
    summaryJa: '紙の本をOCRし、検索できるノートに',
    currentFeaturesJa: ['紙の本のページを撮影してOCR', '書籍単位で整理し、テキストで検索'],
    businessApplicationsJa: ['紙のマニュアル・カタログのOCRと分類', '現場で紙資料をすぐ引ける検索の仕組み'],
    screenshots: app('bookleaf', 'Book Leaf'),
    video: yt('x-8yaUalWLM', 'Book Leafで紙本ページを記録して検索'),
    links: [{ label: '公式サイト', href: 'https://bookleaf.mjo.app/' }, { label: 'App Store', href: 'https://apps.apple.com/jp/app/book-leaf-ocr-book-notes/id6747080786' }],
  },
  {
    id: 'tab-parking', title: 'こけこけのタブの預かり所', kind: 'Chrome拡張', thumb: 'tab-parking', status: 'published',
    headlineJa: '作業中のブラウザ環境を、まとめて保存・復元。',
    summaryJa: 'タブセットの保存、検索、復元',
    currentFeaturesJa: ['開いているタブをセットとして保存', '保存したセットを検索して復元', '端末内保存が基本'],
    businessApplicationsJa: ['調査・見積もり作業ごとのブラウザ環境の管理', '社内の定型作業で使うページ群の呼び出し'],
    screenshots: [1, 3, 4].map(i => ({ src: `../images/mossu-tab-parking/ja/screenshot-0${i}.jpg`, alt: `こけこけのタブの預かり所の画面 ${i}`, width: 1280, height: 800 })),
    video: yt('webUY8GEiyw', 'MOSSU Tab Parking 紹介動画', '16 / 9'),
    links: [{ label: '詳細ページ', href: '../ja/mossu-tab-parking/' }],
  },
  {
    id: 'kuratabi', title: 'くら旅', kind: 'Webサービス', thumb: 'kuratabi', status: 'published',
    headlineJa: '地域の体験を、検索・予約できるサービスに。',
    summaryJa: '酒蔵体験の検索・予約サービス',
    currentFeaturesJa: ['全国の酒蔵体験を探せる', '体験の予約への導線'],
    businessApplicationsJa: ['複数の店舗・商品・サービスをまとめて探せる情報サイト', '施設・事業者の掲載と、検索から予約・問い合わせへの導線'],
    screenshots: site('kuratabi', 'くら旅', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://osake.work/' }],
  },
  {
    id: 'ohaka', title: 'おはかコンパス', kind: 'Webツール', thumb: 'ohaka-compass', status: 'published',
    headlineJa: '質問に答えるだけで、必要な情報にたどり着く。',
    summaryJa: '墓石の汚れ・掃除方法・費用目安の案内',
    currentFeaturesJa: ['写真や質問から墓石の汚れの種類を整理', '掃除方法と費用の目安を案内', '登録不要・無料（業者紹介や予約は行わない）'],
    businessApplicationsJa: ['顧客が質問に答えて最適な商品・サービスにたどり着く診断サイト', '問い合わせ前の自己解決を助ける案内ツール'],
    screenshots: site('ohaka-compass', 'おはかコンパス', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://ohaka.jso.app/' }],
  },
  {
    id: 'gazohub', title: 'GAZO Hub', kind: 'Webツール', thumb: 'gazohub', status: 'published',
    headlineJa: '画像の加工を、ブラウザだけで完結。',
    summaryJa: '画像の圧縮・変換・切抜き等',
    currentFeaturesJa: ['圧縮・形式変換・トリミング・背景削除', '処理はブラウザ内で完結'],
    businessApplicationsJa: ['商品写真のサイズ・形式の統一', 'ECやチラシ入稿前の画像準備の効率化'],
    screenshots: site('gazohub', 'GAZO Hub', 640, 1536),
    links: [{ label: '公式サイト', href: 'https://mjo.app/ja' }],
  },
  {
    id: 'doga', title: 'DOGA Hub', kind: 'Webツール', thumb: 'doga', status: 'published',
    headlineJa: '動画の変換・カットを、外部送信せずに。',
    summaryJa: 'ブラウザ内の動画変換・カット・圧縮',
    currentFeaturesJa: ['形式変換・カット・圧縮', 'ローカル処理でファイルを外部送信しない'],
    businessApplicationsJa: ['店舗・営業用動画の簡易加工', 'SNS投稿用の動画素材の書き出し'],
    screenshots: site('doga', 'DOGA Hub', 640, 1342),
    links: [{ label: '公式サイト', href: 'https://doga.jso.app/ja' }],
  },
  {
    id: 'vibe-mix', title: 'VIBE MIX LAB', kind: 'Webアプリ', thumb: 'vibe-mix', status: 'published',
    headlineJa: '音声素材の処理を、ブラウザで自動化。',
    summaryJa: '音源ミックス、BPM同期',
    currentFeaturesJa: ['自分の曲やAI生成トラックをAuto DJミックス', 'BPM同期・ハーモニックミキシング・クロスフェード'],
    businessApplicationsJa: ['店舗BGMやイベント用音源の編集', 'ブラウザ内での音声素材の加工・自動処理'],
    screenshots: site('vibe-mix', 'VIBE MIX LAB', 640, 1215),
    links: [{ label: '公式サイト', href: 'https://vibe-mix.jso.app/ja' }],
  },
  {
    id: 'sayscan', title: 'SayScan', kind: 'iOSアプリ', thumb: 'sayscan', status: 'published',
    headlineJa: '外国語の文字を、カメラで翻訳して発音。',
    summaryJa: 'カメラ翻訳と発音',
    currentFeaturesJa: ['メニューや標識をカメラで撮って翻訳', '発音をその場で確認'],
    businessApplicationsJa: ['外国人のお客様への接客補助', '多言語での情報提供（業務に合わせた翻訳精度の検証は別途必要）'],
    screenshots: app('sayscan', 'SayScan'),
    links: [{ label: '公式サイト', href: 'https://sayscan.mjo.app/' }, { label: 'App Store', href: 'https://apps.apple.com/us/app/sayscan-translate-pronounce/id6747715474' }],
  },
  {
    id: 'nomadcalc', title: 'NomadCalc', kind: 'iOSアプリ', thumb: 'nomadcalc', status: 'published',
    headlineJa: '通貨換算を、オフラインでも素早く。',
    summaryJa: '現在地に応じた通貨換算',
    currentFeaturesJa: ['現在地に応じたレート表示', 'オフラインでも使える通貨換算'],
    businessApplicationsJa: ['海外取引・出張時の費用試算', '外貨表示が必要な業務アプリの換算UI'],
    screenshots: app('nomadcalc', 'NomadCalc'),
    video: yt('UwZM5SweR8M', '海外旅行向け為替計算アプリ「NomadCalc」紹介動画'),
    links: [{ label: '公式サイト', href: 'https://nomad-calc.mjo.app/' }, { label: 'App Store', href: 'https://apps.apple.com/us/app/nomadcalc-currency-converter/id6758569780' }],
  },
  {
    id: 'nomadcalc-chrome', title: 'NomadCalc Chrome拡張', kind: 'Chrome拡張', thumb: 'nomadcalc-chrome', status: 'published',
    headlineJa: 'Web上の価格を、手数料込みで換算。',
    summaryJa: '価格を手数料・税・送料込みで換算',
    currentFeaturesJa: ['ページ上の価格を選択して換算', '手数料・税・送料・カード手数料を加味', '右クリックやショートカットで操作'],
    businessApplicationsJa: ['海外仕入れ・価格比較時の実費算出の補助', '社内ブラウザ作業に組み込む計算ツール'],
    screenshots: site('nomadcalc-chrome', 'NomadCalc Chrome拡張', 640, 1600),
    links: [{ label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/jamchabjmbgbopjliapdfmfbalnipldp' }],
  },
  {
    id: 'travel-atm', title: 'Travel ATM Cost', kind: 'Webツール', thumb: 'travel-atm', status: 'published',
    headlineJa: '複数条件の費用を、事前に比較する。',
    summaryJa: 'ATM出金の手数料・為替・DCCの比較',
    currentFeaturesJa: ['海外ATM出金の手数料・為替・DCCを含めた総コストを比較', '引き出す前に実費を試算'],
    businessApplicationsJa: ['複数条件を含む料金・費用の比較シミュレーター', '見積もり前の概算ツール'],
    screenshots: site('travel-atm', 'Travel ATM Cost', 640, 1600),
    links: [{ label: '公式サイト', href: 'https://travel-atm-cost.jso.app/ja/' }],
  },
  {
    id: 'mossu', title: 'こけこけ', kind: 'iOSアプリ', thumb: 'mossu', status: 'published',
    headlineJa: '仕事から私生活へ、3分で切り替える。',
    summaryJa: '瞑想タイマーと苔の育成',
    currentFeaturesJa: ['仕事終わりの短い瞑想で区切りを作る', '積み重ねで苔の生き物が育つ'],
    businessApplicationsJa: ['継続を促すゲーム要素（育成）の設計', '従業員の休息習慣づくりのツール'],
    screenshots: app('mossu', 'こけこけ'),
    video: yt('pxI4InV8Lak', '「こけこけ」アプリの紹介'),
    links: [{ label: '公式サイト', href: 'https://mossu.jso.app/ja/' }],
  },
  {
    id: 'lofi-window', title: 'LOFI WINDOW', kind: 'Webアプリ', thumb: 'lofi-window', status: 'published',
    headlineJa: '集中と休息のための、デジタルな窓。',
    summaryJa: 'ライブ映像と音楽による集中環境',
    currentFeaturesJa: ['世界各地のライブシティカメラを表示', 'Lo-fi音楽とともに集中・リラックス'],
    businessApplicationsJa: ['店舗・待合室のサイネージ演出', 'オフィスの集中・休息環境のデジタル体験'],
    screenshots: site('lofi-window', 'LOFI WINDOW', 640, 400),
    video: yt('631BQOfRg1U', '「LOFI WINDOW」アプデ版紹介動画', '16 / 9'),
    links: [{ label: '公式サイト', href: 'https://lofi-window.jso.app/ja' }],
  },
  {
    id: 'seidoku', title: '静読', kind: 'Webアプリ（PWA）', thumb: 'seidoku', status: 'published',
    headlineJa: '文章を、スマホの中だけで音声にして読み上げる。',
    summaryJa: '端末内で動く音声読み上げ付きの青空文庫リーダー',
    currentFeaturesJa: [
      '青空文庫の作品を静かに読めるブラウザ読書サイト（PWA・オフライン対応）',
      'スマートフォンのブラウザでも再生できる音声読み上げ。音声合成モデルを端末内で動かし、サーバーに本文を送らない',
      '日本語の読み・アクセント解析（Open JTalk）をWebAssembly化し、軽量な音声合成モデルをONNX Runtime Webで推論',
      'アカウント・広告・おすすめフィードなし',
    ],
    businessApplicationsJa: [
      '社内マニュアルや作業手順書を、現場でスマホから聞ける読み上げツール',
      '商品説明・観光案内・館内案内などの音声ガイド（専用アプリ不要のWebで提供）',
      '高齢の方や文字を読むのが負担な方に向けた、Webサイト・お知らせの読み上げ',
      '機密文書でも外部の音声APIに送らずに音声化できる仕組み（読みの精度・声の利用条件は用途ごとに確認が必要）',
    ],
    technologyJa: [
      '音声合成：Tiny Voca Japanese（つくよみちゃん）に韻律の追加学習を行ったモデル',
      '推論：ONNX Runtime Web（ブラウザ内）',
      '日本語解析：Open JTalk / pyopenjtalk-plus を WebAssembly 化',
    ],
    screenshots: site('seidoku', '静読', 640, 1198),
    video: yt('H1BN1Xkm1wI', '静読 SEIDOKU 紹介動画'),
    links: [{ label: '公式サイト', href: 'https://seidoku.jso.app/' }],
  },
];

// What each product proves (FIELD DX positioning: products are evidence that a
// real field problem can be turned into a product, not items for sale).
const PROOF = {
  'houji-tool': { domainJa: '寺院・葬祭関連業務', capabilityJa: '特定業界の業務ルールの製品化', transferJa: ['期限管理', '帳票生成', '計算'], tagsJa: ['業界固有ロジック', '帳票生成', '期限管理', '業務システム'] },
  'onvault': { domainJa: '紙の文書管理', capabilityJa: '紙業務のデジタル化', transferJa: ['OCR', '文書検索', '情報管理'], tagsJa: ['オンデバイスOCR', '全文検索', '機密情報の取り扱い'] },
  'hanrei': { domainJa: '法律・専門情報', capabilityJa: '専門情報のデータベース化', transferJa: ['製品検索', '技術資料検索'], tagsJa: ['データ構造化', '検索サイト', '専門知識の発信'] },
  'kuratabi': { domainJa: '観光・酒蔵体験', capabilityJa: '業界特化の顧客向けサービス', transferJa: ['予約', '施設検索'], tagsJa: ['業界特化サービス', '検索', '予約導線'] },
  'gazohub': { domainJa: '画像制作・加工', capabilityJa: 'コンテンツ処理の自動化', transferJa: ['商品画像', '入稿作業'], tagsJa: ['ブラウザ内処理', '一括変換', '販促素材'] },
  'sayscan': { domainJa: '旅行・多言語', capabilityJa: 'カメラ認識と多言語処理', transferJa: ['現場入力', '外国人対応'], tagsJa: ['カメラ認識', '翻訳', 'モバイル'] },
  'nomadcalc': { domainJa: '旅行・通貨', capabilityJa: '複雑な計算の簡略化', transferJa: ['見積もり', '料金計算'], tagsJa: ['計算ロジック', 'オフライン', 'モバイル'] },
  'agrilens': { domainJa: '農業・圃場管理', capabilityJa: '衛星データとAIによる現場判断の支援', transferJa: ['遠隔モニタリング', 'AIエージェント', '判断基準の共有'], tagsJa: ['衛星データ', '生成AI', '地図'] },
  'houji-app': { domainJa: '寺院・葬祭関連（個人向け）', capabilityJa: '期限計算と通知の自動化', transferJa: ['期限管理', '通知'], tagsJa: ['期限管理', '通知', 'モバイル'] },
  'kasane': { domainJa: '習慣・時間管理', capabilityJa: '複数工程の時間管理', transferJa: ['作業時間管理', 'ルーティン管理'], tagsJa: ['タイマー', '記録', 'モバイル'] },
  'json-bay': { domainJa: 'データ変換', capabilityJa: '業務データの変換・検証', transferJa: ['システム間連携', '入力検証'], tagsJa: ['データ変換', 'Excel / CSV', 'ブラウザ内処理'] },
  'bookleaf': { domainJa: '読書・紙の資料', capabilityJa: '紙資料のOCRと分類', transferJa: ['マニュアル検索', '資料整理'], tagsJa: ['OCR', '検索', 'モバイル'] },
  'tab-parking': { domainJa: 'ブラウザ作業', capabilityJa: '作業環境の保存と再現', transferJa: ['調査作業の管理', '定型作業の呼び出し'], tagsJa: ['Chrome拡張', '端末内保存'] },
  'ohaka': { domainJa: '墓石の手入れ', capabilityJa: '質問に答えるだけの診断・案内', transferJa: ['商品診断', '問い合わせ前の自己解決'], tagsJa: ['診断フロー', '画像入力', '情報発信'] },
  'doga': { domainJa: '動画制作・加工', capabilityJa: '動画処理のブラウザ内完結', transferJa: ['販促動画', '素材処理'], tagsJa: ['ブラウザ内処理', '動画'] },
  'vibe-mix': { domainJa: '音楽・音声', capabilityJa: '音声処理の自動化', transferJa: ['店舗BGM', '音声素材の加工'], tagsJa: ['音声処理', 'ブラウザ内処理'] },
  'nomadcalc-chrome': { domainJa: '海外購入・価格比較', capabilityJa: '手数料込みの実費計算', transferJa: ['仕入れ価格の算出', '価格比較'], tagsJa: ['Chrome拡張', '計算ロジック'] },
  'travel-atm': { domainJa: '海外での出金', capabilityJa: '複数条件の費用比較', transferJa: ['料金シミュレーター', '概算見積もり'], tagsJa: ['比較シミュレーション', '計算ロジック'] },
  'mossu': { domainJa: '休息・メンタルケア', capabilityJa: '継続を促すゲーム要素の設計', transferJa: ['習慣化支援', '従業員向けツール'], tagsJa: ['育成ゲーム', 'モバイル'] },
  'lofi-window': { domainJa: '集中・リラックス', capabilityJa: 'ライブ映像と音楽の組み合わせ', transferJa: ['店舗サイネージ', '待合室の演出'], tagsJa: ['ライブ映像', 'Webアプリ'] },
  'routrait': { domainJa: '移動・歩行の記録', capabilityJa: '位置情報の自動記録と、続けたくなる体験設計', transferJa: ['移動記録', '訪問頻度の可視化', '習慣化支援'], tagsJa: ['GPS', '自動記録', 'ジェネラティブアート', 'モバイル'] },
  'revisit': { domainJa: '設備販売・保守の営業', capabilityJa: '営業機会の発掘と訪問計画の自動化', transferJa: ['訪問計画', 'ルート最適化', '期限管理'], tagsJa: ['ルート最適化', '地図', '業務SaaS', 'PWA'] },
  'seihon': { domainJa: '個人出版・電子書籍', capabilityJa: '散らばった発信を、決まった形式の成果物に変換', transferJa: ['文書生成', '資料の再構成', 'ファイル書き出し'], tagsJa: ['生成AI', 'EPUB', '文書の自動生成'] },
  'seidoku': { domainJa: '読書・音声', capabilityJa: '端末内で動く音声読み上げ', transferJa: ['マニュアル読み上げ', '音声ガイド'], tagsJa: ['音声合成', 'オンデバイスAI', 'PWA'] },
};
for (const p of projects) Object.assign(p, PROOF[p.id] || {});

// Folder tints: colourful but translucent (glass folder).
const categories = [
  { id: 'operations', titleJa: '業務効率化', descriptionJa: '手作業・計算・定型業務を減らす仕組み', color: '#10b981', color2: '#065f46',
    projectIds: ['houji-tool', 'kasane', 'json-bay', 'onvault', 'houji-app', 'routrait', 'revisit', 'seihon'], coverProjectIds: ['houji-tool', 'json-bay', 'kasane'] },
  { id: 'ai', titleJa: 'AI・データ活用', descriptionJa: 'AIやデータを現場の判断に生かす仕組み', color: '#06b6d4', color2: '#155e75',
    projectIds: ['agrilens', 'onvault', 'seidoku', 'bookleaf'], coverProjectIds: ['agrilens', 'onvault', 'seidoku'] },
  { id: 'sales', titleJa: '集客・販路開拓', descriptionJa: '顧客が情報を見つけ、行動に移せる仕組み', color: '#f59e0b', color2: '#9a3412',
    projectIds: ['kuratabi', 'ohaka'], coverProjectIds: ['kuratabi', 'ohaka'] },
  { id: 'content', titleJa: '販促・コンテンツ制作', descriptionJa: '画像や動画の制作・加工を効率化', color: '#ec4899', color2: '#831843',
    projectIds: ['gazohub', 'doga', 'vibe-mix', 'seidoku'], coverProjectIds: ['gazohub', 'doga', 'vibe-mix'] },
  { id: 'global', titleJa: '多言語・海外対応', descriptionJa: '言葉・通貨・費用の障壁を減らす', color: '#8b5cf6', color2: '#3b0764',
    projectIds: ['sayscan', 'nomadcalc', 'travel-atm', 'nomadcalc-chrome'], coverProjectIds: ['sayscan', 'nomadcalc', 'travel-atm'] },
  { id: 'wellbeing', titleJa: '働き方・ウェルビーイング', descriptionJa: '習慣・集中・休息のための仕組み', color: '#14b8a6', color2: '#134e4a',
    projectIds: ['routrait', 'mossu', 'kasane', 'lofi-window', 'seidoku'], coverProjectIds: ['routrait', 'mossu', 'kasane'] },
  { id: 'information', titleJa: '情報管理・検索', descriptionJa: '必要な情報をすぐ探せる仕組み', color: '#3b82f6', color2: '#1e3a8a',
    projectIds: ['onvault', 'hanrei', 'bookleaf', 'tab-parking'], coverProjectIds: ['onvault', 'hanrei', 'bookleaf'] },
];

const DEFAULT_CATEGORY = 'operations';

// Contact: consultation by email (info@mjo.app, confirmed by the owner).
const contact = {
  primary: { label: 'info@mjo.app へ相談する', href: 'mailto:info@mjo.app?subject=' + encodeURIComponent('業務改善の共同開発について'), email: 'info@mjo.app' },
  others: [
    { label: 'GitHub', href: 'https://github.com/a-kifumi' },
    { label: 'App Store 開発者ページ', href: 'https://apps.apple.com/us/developer/akifumi-yoshimura/id1819749795' },
  ],
  canonical: 'https://a-kifumi.github.io/business/',
  brand: 'FIELD DX',
};

const projectById = Object.fromEntries(projects.map(p => [p.id, p]));

g.BizData = { projects, categories, DEFAULT_CATEGORY, contact, projectById };
})(typeof window !== 'undefined' ? window : globalThis);
