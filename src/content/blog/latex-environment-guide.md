---
title: 最強のLaTeX環境構築（PDF資料）
description: LaTeXとVS Codeの導入から、設定、エラーの直し方、便利な拡張機能までを1冊にまとめたPDF資料です。設定ファイルも配布しています。
pubDate: 2024-05-19
tags: [LaTeX, VSCode, 環境構築]
source:
  name: GitHub（v1.1.0）
  url: https://github.com/vyuma/LaTeX_repo/releases/tag/v1.1.0
---

LaTeX環境構築会のために、リュカさんと一緒に作った資料です。自分のパソコンにLaTeXとVS Codeを入れ、快適に書けるようになるまでを、用語の説明から順に書いています。

- [最強のLaTeX環境構築（PDF）](https://github.com/vyuma/LaTeX_repo/releases/download/v1.1.0/LaTeX_environment.pdf)：説明会の資料の本編
- [VS CodeでLaTeXを書く（PDF）](https://github.com/vyuma/LaTeX_repo/releases/download/v1.1.0/latex-tutorial.pdf)：導入用のスライド

## 書いてあること

1. **導入**：LaTeXとVS Codeとは何か、Cloud LaTeXの使い方
2. **環境構築**：基本の用語、TeX Live、VS Code、latexmk、LaTeX Workshopの設定
3. **LaTeXの解説**：コンパイルの仕組み、エラーの読み方と直し方、パッケージの追加
4. **VS Codeの解説**：検索と置換、ショートカット、スニペットの作り方
5. **外部ツール**：Ultra Math Preview、SyncTeX、表の作成、手書きの数式入力、GitHub Copilot

## そのまま使える設定ファイル

- [setting.json](https://github.com/vyuma/LaTeX_repo/releases/download/v1.1.0/setting.json)：VS Codeの設定
- [defult.latexmkrc](https://github.com/vyuma/LaTeX_repo/releases/download/v1.1.0/defult.latexmkrc)：latexmkの設定
- [helloworld.tex](https://github.com/vyuma/LaTeX_repo/releases/download/v1.1.0/helloworld.tex)：動作確認用のファイル

もとのファイルは[GitHubのリポジトリ](https://github.com/vyuma/LaTeX_repo)で公開しています。この環境を授業でどう使っているかは、[LaTeXで板書ノートをとる方法](/blog/latex-lecture-notes/)に書きました。
