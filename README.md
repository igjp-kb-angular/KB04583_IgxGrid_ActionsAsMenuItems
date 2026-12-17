# [Ignite UI for Angular 10.2 新機能] IgxGrid asMenuItems インプットによる行のピン止めと編集機能の呼び出し

IgxGrid の行にマウスカーソルを重ねると表示されるアクションを、メニュー項目として表示するサンプルです。

`igx-grid-pinning-actions` (行のピン止め) と `igx-grid-editing-actions` (行の編集と削除) には、`asMenuItems` インプットがあります。
これを `true` にすると、行の右端のメニューから、行のピン止めと編集機能を呼び出せます。
旧版の `displayDensity="compact"` は、最新版では CSS カスタムプロパティ `--ig-size` で指定します。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxGrid asMenuItems インプットによる行のピン止めと編集機能の呼び出し](https://kb.jp.infragistics.com/?p=4583)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-action-strip` の中に、`asMenuItems` を有効にしたピン止めと編集のアクションを配置しています。
- [src/app/home/home.scss](src/app/home/home.scss): グリッドのサイズを、`--ig-size` で小さくしています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
