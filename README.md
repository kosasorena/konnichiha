# konnichiha

聞くのも答えるのも自分、の会話風チャットです。
AIは使いません。送るたびに「聞く人」と「答える人」が入れ替わります。

## できること

- 自問自答を会話の形で残す
- 5時間と週間の送信回数制限（回数は変更可、0で無制限）
- 名前、制限メッセージ、背景色、背景画像、吹き出しの色の変更

## 使い方

1. このリポジトリをダウンロードする
2. `index.html` をブラウザで開く

インストールもビルドも不要です。

## GitHub Pagesで公開する

1. リポジトリの Settings を開く
2. Pages で Branch を `main`、フォルダを `/ (root)` にして保存する

## 他のサイトに組み込む

```html
<iframe src="公開したURL" width="360" height="600" title="konnichiha"></iframe>
```

## フォルダ構成

```
konnichiha/
├── index.html
├── css/style.css
├── js/
│   ├── storage.js    保存
│   ├── limit.js      回数制限
│   ├── settings.js   設定と見た目
│   └── app.js        画面の操作
├── README.md
└── .gitignore
```

## データと制限について

会話と設定はお使いのブラウザ内に保存され、外部へ送信しません。
回数制限は遊びと区切りのためのもので、設定画面や保存データの削除で解除できます。
