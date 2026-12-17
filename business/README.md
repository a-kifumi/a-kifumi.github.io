# /business/ — 事業課題別の実績カタログ

法人・事業者向けのページ。既存の3Dトップ（`/`）や一覧（`/ja/`, `/list/`）とは独立した静的ページで、ビルド不要です。

- `index.html` … マークアップ
- `business.css` … スタイル（フォルダの色はカテゴリの `color` / `color2`）
- `data.js` … 製品（`projects`）とカテゴリ（`categories`）、連絡先（`contact`）
- `route.js` … URL（`#category=…&project=…`, `#view=list`, `#view=contact`）の解析・生成（純関数）
- `app.js` … カルーセル、カテゴリ、詳細、一覧、相談の画面
- `assets/thumbs/<id>.webp` … フォルダとカード用のサムネイル（300×400、最初のスクリーンショットの上部）
- `tests/catalog.test.mjs` … データとURLのテスト

## 確認

```bash
python3 -m http.server 8000 --bind 127.0.0.1   # → http://127.0.0.1:8000/business/
node --test business/tests/catalog.test.mjs
```

## 製品を追加する

1. `docs/project-addition-policy.md` のゲートを満たしていること（公開済み・一次情報で確認済み）。
2. スクリーンショットを `images/preview-3d/<dir>/` に置く（data.js からは `../images/...` の相対パスで参照）。
3. サムネイルを作る（例）:
   ```bash
   python3 -c "from PIL import Image; im=Image.open('images/preview-3d/<dir>/site.jpg').convert('RGB'); w,h=im.size; im=im.crop((0,0,w,min(h,int(w*4/3)))); im.thumbnail((300,400)); im.save('business/assets/thumbs/<dir>.webp','WEBP',quality=72,method=6)"
   ```
4. `data.js` の `projects` にレコードを追加し、該当カテゴリの `projectIds`（必要なら `coverProjectIds`）に id を加える。
   ```js
   {
     id: 'new-tool', title: 'New Tool', kind: 'Webツール', thumb: '<dir>', status: 'published',
     headlineJa: '短い価値の一文。', summaryJa: '一行の現機能',
     currentFeaturesJa: ['公開済みの機能だけ'],
     businessApplicationsJa: ['企業向けの応用例（提案）'],
     screenshots: site('<dir>', 'New Tool', 640, 1600),
     video: yt('<YouTube id>', '動画タイトル'),   // 任意。横長は第3引数に '16 / 9'
     links: [{ label: '公式サイト', href: 'https://…' }],
   },
   ```
5. テストを実行する。
6. `index.html` の `?v=` を更新する（GitHub Pages は10分キャッシュするため、上げないと古い data.js / app.js が表示され続ける）。

数値実績・顧客名・導入事例は根拠がない限り載せないでください。「企業向けに応用できること」は提案例として表示されます。
