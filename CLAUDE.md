# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — HTML/CSS/JavaScript で構築した一般常識クイズアプリ。

## 技術スタック

- HTML / CSS / JavaScript（バニラ、ビルドツールなし）
- 外部ライブラリ・フレームワーク不使用

## 開発コマンド

ビルドステップは不要。ブラウザで直接 `index.html` を開いて動作確認する。

```bash
# ローカルサーバーを立ち上げる場合（Python）
python3 -m http.server 8080

# または Node.js の http-server を使う場合
npx http-server -p 8080
```

## アーキテクチャ

バニラ JS の単一ページアプリ。状態管理・画面遷移・クイズロジックをすべて JavaScript で実装する。

- **index.html** — 唯一の HTML ファイル。各画面（スタート・クイズ・結果）は CSS の表示切り替えで制御する
- **style.css** — レイアウトとアニメーション
- **script.js** — クイズデータ・ゲームロジック・DOM 操作をすべて含む

### データ構造

クイズ問題は `script.js` 内の配列で管理する想定:

```js
const questions = [
  {
    question: "問題文",
    choices: ["選択肢A", "選択肢B", "選択肢C", "選択肢D"],
    answer: 0  // 正解のインデックス
  }
];
```

### 画面フロー

`スタート画面 → クイズ画面（問題を順に表示）→ 結果画面`

各画面の切り替えは `display: none / block` または CSS クラスの付け外しで行う。
