# Indigo テーマの適用方法

Ignite UI for Angular で、Indigo テーマを適用するサンプルです。
Indigo テーマは、`styles.scss` で Indigo 用のパレットとスキーマを指定して適用します。
このサンプルでは Indigo (dark) テーマを適用し、ダイアログ、Select、InputGroup を表示して見た目を確認できます。

詳しい解説は、KB 記事「[Indigo テーマの適用方法](https://kb.jp.infragistics.com/?p=4207)」を参照してください。

## ポイント

- [src/styles.scss](src/styles.scss): `theme` ミックスインに `$dark-indigo-palette` と `$dark-indigo-schema` を渡して、Indigo (dark) テーマを適用しています。Indigo (light) テーマにする場合の行も、コメントで載せています。
- [src/app/home/home.html](src/app/home/home.html): テーマの見た目を確認するための、ダイアログと、Select や InputGroup を使ったフォームです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
