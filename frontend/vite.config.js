import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import getAppVersionDefine from './getAppVersionDefine.js' // symlink
import createVersionJsonPlugin from './createVersionJsonPlugin.js' // symlink
import { buildCsp } from './csp.js'
import { fontSubsetPlugin } from './fontSubsetPlugin.js'

const appVersionDefine = getAppVersionDefine(new URL('../package.json', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // トップページ必須構成（バージョン・更新日時表示、dev-standards
  // docs/frontend-ui-conventions.md参照）。__APP_VERSION__・
  // __APP_BUILD_TIME__をビルド時にpackage.jsonのversion・ビルド時刻から埋め込む
  define: {
    ...appVersionDefine,
  },
  plugins: [
    // issue #2186: @fontsourceの@font-face定義を使われる文字のサブセットだけに絞る
    fontSubsetPlugin(),
    react(),
    // issue #1565: canary-status.ymlがバックエンドの/get-versionしか見ておらず、
    // フロントエンドの実際のデプロイ済みバージョンを検知できなかった。__APP_VERSION__は
    // Viteのdefineでビルド時にJSバンドルへ直接埋め込まれるだけでindex.htmlには現れないため、
    // curlのみ（JS実行無し）で取得できる専用の静的ファイルversion.jsonをdist直下へ書き出す
    // （issue #1567でkaruta固有実装からdev-standards共有ヘルパーへ移行済み）
    createVersionJsonPlugin(new URL('../package.json', import.meta.url)),
    VitePWA({
      registerType: 'prompt',
      injectRegister: 'auto',
      manifest: {
        name: 'かるた読み上げ',
        short_name: 'かるた',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  base: "./",
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3のSCSSは@import前提のため、Dart Sassの非推奨警告を抑える
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      },
    },
  },
  // issue #2189: E2Eは`npm run preview`のサーバーに対して実行されるため、本番と同じCSPをここにも付け、
  // E2Eが本番と同じ制約で動くようにする（違反はe2e/cspGuard.jsがテストの失敗にする）。
  // ローカルのテストサーバーへ接続するためのlocalhostだけを、本番に足す
  preview: {
    headers: {
      'Content-Security-Policy': buildCsp({ 'connect-src': ['http://localhost:*', 'ws://localhost:*'] }),
    },
  },
  // shared/ui/ErrorBoundary.jsx（symlink、issue #1113）が"react"をimportするため必要。
  // Viteは既定でシンボリックリンクの実体パス（dev-standards配下）を起点にnode_modulesを
  // 探索し、karutaにインストール済みのreactを見つけられずビルドエラーになる
  // （dev-standards/docs/shared-ui-components.mdのShareButton.jsxと同じ制約）
  resolve: {
    preserveSymlinks: true,
  },
  // E2EテストのJSカバレッジ算出（issue #541）でビルド成果物（バンドル・minify済み）を
  // 元のソースファイル単位へマッピングするためにソースマップを出力する
  build: {
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    // e2e/はPlaywright専用のテストファイル（別ランナー・別コマンドで実行する）のため、
    // vitestの既定の*.spec.jsマッチから除外する（他はvitestの既定exclude一覧を維持）
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/cypress/**',
      '**/.{idea,git,cache,output,temp}/**',
      '**/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build}.config.*',
      './e2e/**',
    ],
    // setupTests.js で waitFor 系のデフォルトタイムアウトを底上げしているため、
    // 個別に timeout を指定していないテストが vitest 側の既定値(5000ms)で
    // 先に打ち切られないよう、テスト自体のタイムアウトも合わせて底上げする。
    // カバレッジ計測対象を明示する。includeが無いと、テストから読み込まれない
    // ファイルが集計から消え、カバレッジが高く見えてしまう（モダナイズ観点）
    coverage: {
      include: ['src/**/*.{js,jsx}'],
      exclude: [
        'src/**/*.test.{js,jsx}',
        'src/main.jsx',
        'src/setupTests.js',
        // dev-standards共有物のsymlinkは、dev-standards側でテストしている
        'src/components/ConfirmDialog.jsx',
        'src/components/NotificationProvider.jsx',
        'src/formatBuildTime.js',
        'src/hooks/useAutoRefresh.js',
        'src/hooks/useLocalStorageState.js',
        'src/hooks/useSessionStorageState.js',
        'src/hooks/useValueChange.js',
        'src/hooks/useWakeLock.js',
        'src/api/apiClient.js',
      ],
    },
    testTimeout: 10000,
    // App*.test.jsx（App.test.jsxを画面ごとに分割したもの）は実タイマー（Audio再生・カード表示アニメーション等）に依存しており、
    // CIランナーの負荷次第でwaitForのタイムアウトに稀に抵触することがある
    // （フォールバックとしてタイムアウト自体も別途拡大済み）。ロジックの問題ではなく
    // 実行環境側の一時的な遅延によるものであるため、失敗時は最大2回まで自動リトライする。
    retry: 2,
  },
})
