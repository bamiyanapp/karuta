# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## iOSシミュレーターでの起動と主要操作の確認

`ios-simulator/`は、iOSシミュレーターでアプリを確認する道具です（issue #2294）。

- 確認する環境は、最低対応OSと最新OSの2つです。最低対応OSは、Xcodeプロジェクトの`IPHONEOS_DEPLOYMENT_TARGET`から読みます
- 起動の確認: アプリをインストールして起動し、15秒後もプロセスが残っていることを見ます
- 主要操作の確認: [Maestro](https://maestro.mobile.dev/)で`main-flow.yaml`を実行します。かるたを選び、札を1枚読み上げます
- 結果は、OSごとの成否・所要時間・画面の画像を、Markdown（`summary.md`）にまとめます
- 実行の頻度は、週次と手動です。PRごとには実行しません

macOSで、`frontend/`をカレントディレクトリにして実行します。XcodeとMaestroが要ります。

```sh
node ios-simulator/check.js --app <App.appのパス> --out <結果の出力先>
```
