import { test, expect } from '@playwright/test';
import { startCoverage, stopCoverage, closeContext } from './coverage.js';
import { startCspWatch, resetCspWatch, assertNoCspViolations } from './cspGuard.js';
import { captureScreenshot } from './screenshot.js';
import { runAxeCheck } from './axe.js';

// issue #2189: CSP違反が1件でもあれば、テストを失敗させる
test.beforeEach(resetCspWatch);
test.afterEach(assertNoCspViolations);

// issue #576対応: E2EのJSカバレッジを引き上げるため、これまでquiz-room.spec.jsの
// クイズ大会モードでしかカバーできていなかった通常モード（カテゴリ選択→読み上げ→
// 結果表示）と、主要な参照画面（絵札印刷・全札一覧・詳細・更新履歴・指摘一覧）を
// 一連の実操作で通しでカバーする。実際のデプロイ済みバックエンドに対して実行する
// ため（quiz-room.spec.jsと同じ方針）、書き込みを伴う操作のうち本番データを恒久的に
// 汚す可能性があるもの（かるたの誤り指摘の実送信、絵札PDFの実生成）は行わず、
// フォームの表示確認や画面遷移・表示内容の確認にとどめる
test('normal read-aloud flow (category select -> phrase -> result), then browses print/reference views (issue #576)', async ({ browser }, testInfo) => {
  // アプリ共有画面（issue #1429）のURLコピー（navigator.clipboard.writeText）の
  // 成功経路を検証するため、quiz-room.spec.jsの招待URLコピーテストと同様に
  // clipboard-write権限を付与する
  const context = await browser.newContext({ permissions: ['clipboard-write'] });
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  // print-efuda画面の「印刷する」ボタンでwindow.print()の実ダイアログを
  // 開かせないよう、ナビゲーション前に上書きしておく
  await page.addInitScript(() => {
    window.__printCalled = false;
    window.print = () => { window.__printCalled = true; };
  });

  // PWAの「オフラインで利用可能になりました」トースト（PwaUpdatePrompt.jsx）は
  // position: fixedで画面下部に表示され、5秒後に自動で消えるが、それまでの間は
  // 同じ位置にあるトップ画面のフッターリンク（全札一覧を見る／このアプリを共有する／
  // バージョン情報リンク等、issue #1429）を覆いクリックをブロックすることがある
  // （PwaUpdatePrompt.jsx自身のコメントに既知の不具合として記載あり）。
  // このテストはそのフッターリンクを実際にクリックするため、都度出現していれば
  // 明示的に閉じる
  const dismissPwaToastIfPresent = async () => {
    try {
      await page.getByRole('button', { name: '閉じる' }).click({ timeout: 500 });
    } catch {
      // トーストが出ていなければ何もしない
    }
  };

  try {
    await page.goto('/');

    // 参照系画面（全札一覧・更新履歴・指摘一覧）への導線は、どなた向けかを選ぶ前の
    // トップ画面（App.jsxの`selectedCategories.length === 0 && !division`）にしか
    // 無い。カテゴリ選択後のゲーム画面には存在しないため、division選択前に
    // 先に一通り確認しておく。指摘一覧は全札一覧画面上部（issue #1429）、更新履歴は
    // バージョン情報のリンク（同issue）から、それぞれ経由して確認する
    // 全札一覧画面: 検索・絞り込み・詳細画面への遷移
    await dismissPwaToastIfPresent();
    await page.getByText('全札一覧を見る →').click();
    await expect(page.getByRole('heading', { name: '全札一覧' })).toBeVisible();
    await page.getByPlaceholder('読み札・読み・答えで検索').fill('ふでこぞう');
    const matchedRow = page.getByRole('row', { name: /ふでこぞう/ });
    await expect(matchedRow).toBeVisible();
    await captureScreenshot(page, testInfo, 'all-phrases-search-result', '全札一覧画面：検索結果が絞り込まれた状態');
    await matchedRow.click();

    // 詳細画面（かるたの誤りを指摘するフォームは表示だけ確認し、実送信はしない
    // ——本番データへ恒久的な指摘レコードが残ってしまうため）
    await expect(page.getByRole('heading', { name: /の詳細$/ })).toBeVisible();
    await expect(page.getByText('読み上げる')).toBeVisible();
    await expect(page.getByText('かるたの誤りを指摘する')).toBeVisible();
    await expect(page.getByPlaceholder('例：かなが間違っている、フレーズが違うなど')).toBeVisible();
    await captureScreenshot(page, testInfo, 'detail-view', '詳細画面：かるたの誤りを指摘するフォームが表示された状態');
    // issue #1271: page.getByText('← 戻る')は既定で部分一致するため、更新履歴画面
    // （changelog.json）にこの文字列を含むエントリ（コミットメッセージ・PRタイトル由来）
    // が追加されるとstrict mode violationになる。ボタン要素に限定して回避する
    await page.getByRole('button', { name: '← 戻る' }).click();
    await expect(page.getByRole('heading', { name: '全札一覧' })).toBeVisible();

    // 指摘一覧画面（issue #1429でトップページから全札一覧画面上部へ移設した導線）
    await page.getByText('指摘された内容を確認する').click();
    await expect(page.getByRole('heading', { name: '指摘された内容一覧' })).toBeVisible();
    await captureScreenshot(page, testInfo, 'comments-view', '指摘された内容一覧画面');
    await page.getByRole('button', { name: '← 戻る' }).click();
    await expect(page.getByText('こども向け')).toBeVisible();

    // 更新履歴画面（changelog.jsonをビルド時に同梱しているだけで通信は発生しない）。
    // issue #1429で専用の「更新履歴を見る」ボタンは削除し、バージョン情報
    // （AppVersionInfo）自体をリンクにした
    await dismissPwaToastIfPresent();
    await page.getByRole('button', { name: /^v\d/ }).click();
    // changelog.json本体の各エントリ文中にも「更新履歴」という語が複数回登場するため
    // （例: 本機能自体の追加を記録したエントリ）、getByTextでは複数要素にマッチして
    // strict mode violationになる。見出し要素に限定する
    await expect(page.getByRole('heading', { name: '更新履歴' })).toBeVisible();
    // issue #795: エントリの増加でページ全体の縦幅が際限なく長くなるため、
    // 画面上部（ビューポート内）のみを撮影する
    await captureScreenshot(page, testInfo, 'changelog-view', '更新履歴画面', { fullPage: false });
    await page.getByRole('button', { name: '← 戻る' }).click();
    await expect(page.getByText('こども向け')).toBeVisible();

    // アプリ共有画面（issue #1429で新規追加）。URLコピー・QRコード表示を確認する
    await dismissPwaToastIfPresent();
    await page.getByText('このアプリを共有する').click();
    await expect(page.getByRole('heading', { name: 'このアプリを共有する' })).toBeVisible();
    await expect(page.getByAltText('共有用QRコード')).toBeVisible();
    await page.getByRole('button', { name: 'コピー' }).click();
    await expect(page.getByText('コピーしました')).toBeVisible();
    await captureScreenshot(page, testInfo, 'share-view', 'アプリ共有画面：URLコピー直後の状態');
    await page.getByRole('button', { name: '← 戻る' }).click();
    await expect(page.getByText('こども向け')).toBeVisible();

    // ここから通常の読み上げフロー（カテゴリ選択→読み上げ→結果表示）
    await page.goto('/');
    await dismissPwaToastIfPresent();
    // issue #1561: division選択画面（トップ画面）に対するアクセシビリティ検査
    await runAxeCheck(page, testInfo, 'division-select-view');
    await page.getByText('こども向け').click();
    // こども向けは1タップで即座に読み上げ画面へ遷移する（App.jsxのtoggleDraftCategory）
    await page.getByRole('button', { name: /おばけかるた/ }).click();

    const nextButton = page.getByRole('button', { name: '次の札' });
    await expect(nextButton).toBeVisible();
    await expect(page.getByText('読み上げ済み 0 / 全45枚')).toBeVisible();
    // issue #1561: 読み上げ画面（かるた選択直後、次の札を読む前の状態）に対する検査
    await runAxeCheck(page, testInfo, 'game-view-before-read');

    await nextButton.click();
    // /get-phraseはPolly合成（未キャッシュ時）・Lambdaコールドスタートを伴うことがある
    await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 30000 });

    // もう一度「次の札」を押すと、直前の札の結果（所要時間・答え）が表示されてから
    // 次の札の取得に進む
    await nextButton.click();
    await expect(page.getByText('所要時間')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('読み上げ済み 1 / 全45枚')).toBeVisible();
    await captureScreenshot(page, testInfo, 'normal-mode-result', '通常モード：結果画面（所要時間・答え表示）');
    await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 30000 });

    // 絵札印刷画面
    await page.getByText('絵札を印刷する').click();
    await expect(page.getByText('おばけかるたの絵札印刷')).toBeVisible();
    await expect(page.locator('.efuda-card-text').first()).toBeVisible();
    await captureScreenshot(page, testInfo, 'print-efuda-front', '絵札印刷画面：表面表示');

    // 裏面表示（種別・レベルのみ、読み札本文は出ない）に切り替える
    await page.getByRole('button', { name: '裏面' }).click();
    await expect(page.locator('.efuda-card-back-category').first()).toBeVisible();
    await captureScreenshot(page, testInfo, 'print-efuda-back', '絵札印刷画面：裏面表示');

    // 印刷ダイアログは開かせず、window.print()が呼ばれたことだけ確認する
    await page.getByText('印刷する', { exact: true }).click();
    await expect.poll(() => page.evaluate(() => window.__printCalled)).toBe(true);

    await page.getByRole('button', { name: '← 戻る' }).click();
    await expect(nextButton).toBeVisible();
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});

// issue #576対応: エンジニア向け（複数カテゴリ選択・所持確認不要な種別）のみで
// 到達できる画面・分岐（複数選択トグル、絵札印刷のカテゴリ選択画面からの直接遷移、
// 複数カテゴリ選択時のannounceCategory=trueでの読み上げ）をカバーする
test('engineer division: selects multiple categories, then prints combined efuda directly from the category selection screen (issue #576)', async ({ browser }, testInfo) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  try {
    await page.goto('/');
    await page.getByText('エンジニア向け').click();

    // Git大ピンチ・AWSかるたはいずれも全札にanswerが設定済み（市販品ではなくオリジナル）
    // のため、所持確認の警告表示を経由せずに「絵札を印刷する」がすぐに押せる状態になる
    await page.getByRole('button', { name: /Git大ピンチ/ }).click();
    await page.getByRole('button', { name: /AWSかるた/ }).click();

    // カテゴリ選択画面から直接、複数カテゴリ分の絵札印刷画面へ遷移できる
    // （複数選択のまま読み上げを開始するannounceCategory=trueの分岐は、実際の
    // Polly音声合成を伴い2種別分だと安定して30秒枠を超えていたため、E2Eでは
    // 検証せず、既存のユニットテスト側で確認する）
    await page.getByText('絵札を印刷する').click();
    await expect(page.locator('.efuda-card-text').first()).toBeVisible();
    await captureScreenshot(page, testInfo, 'engineer-multi-category-print', 'エンジニア向け：複数種別選択時の絵札印刷画面');
    await page.getByRole('button', { name: '← 戻る' }).click();

    // 戻った後もカテゴリ選択画面へ正しく復帰する（同じ複数選択のまま）
    await expect(page.getByRole('button', { name: /Git大ピンチ/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /AWSかるた/ })).toBeVisible();
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});

// issue #576対応: 設定フッター（テーマ・言語・声・順番・スピード・回数）、
// 「取った人を記録する」参加者登録・スコア集計（issue #518）、これまでに読み上げた札の
// 履歴表示（issue #548）、「もう一度」「停止」ボタンは、これまでのE2Eテストがいずれも
// こども向けdivision（参加者登録UIが表示されない）か早押し判定フローの検証に終始しており
// カバーできていなかった。エンジニア向けdivisionの単一カテゴリ選択で到達し、一連の
// 操作をまとめて検証する
// issue #820: 一時的に「設定変更・参加者登録」と「repeat/stop・履歴表示」の
// 2テストに分離したが、CIで新たに3回連続の.yomifuda-phraseタイムアウトが
// 発生し差し戻した。原因は、useKarutaReading.jsのプリフェッチ機構
// （prefetchedNextRef、次の札の音声を裏で先読みする）が、設定変更後の
// settingsSignature変化を受けて再フェッチされる際、分離前は設定変更～
// 参加者登録という一連の操作の間にプリフェッチが完了する時間的猶予が
// あったのに対し、分離後は参加者登録のみで即座に「次へ」を押すため、
// プリフェッチが完了する前に「次の札」へ進んでしまい、Pollyコールド
// スタートの同期待ちを毎回踏み抜くようになったためと考えられる。
// 「テストの分離」自体はやり直す前提でこの1テストへ戻した
test('engineer division: toggles settings, records a taker, views history, and uses repeat/stop (issue #576)', async ({ browser }, testInfo) => {
  // 個別のtoBeVisible等のtimeout合計がグローバルの60秒を超えうる
  // （Pollyコールドスタート待ち60秒+30秒 他）ため、テスト全体のtimeoutを底上げする
  test.setTimeout(150000);

  const context = await browser.newContext();
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  try {
    await page.goto('/');
    await page.getByText('エンジニア向け').click();
    await page.getByRole('button', { name: /Git大ピンチ/ }).click();
    await page.getByRole('button', { name: 'かるたを始める' }).click();

    const nextButton = page.getByRole('button', { name: '次の札' });
    await expect(nextButton).toBeVisible();

    // 設定フッター（純粋な表示上のstate切り替えのみで、通信を伴わないもの）
    await page.getByRole('button', { name: 'ダーク' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await page.getByRole('button', { name: '難しい' }).click();
    await page.getByRole('button', { name: 'ゆっくり' }).click();
    await page.getByRole('button', { name: '2回' }).click();

    // 参加者登録（issue #518）: division !== "kids" の場合のみ表示される
    await page.getByText('取った人を記録する').click();
    await page.getByPlaceholder('名前を入力').fill('けんじ');
    await page.getByRole('button', { name: '追加', exact: true }).click();
    await expect(page.getByText('けんじ', { exact: true })).toBeVisible();
    await captureScreenshot(page, testInfo, 'player-registration', '参加者登録：1名登録した状態');

    await nextButton.click();
    // 他のカテゴリより実行頻度が低くPollyキャッシュがコールドになりやすいため
    // （30秒→45秒への引き上げ後もタイムアウトが再発したため、issue #820で
    // 60秒へ再度引き上げた）、余裕を持たせる
    //
    // issue #972: それでも過去3週間のCI実行を調査したところ、frontend-e2e-testの
    // 失敗のうち94%（18件中17件）がこの60秒タイムアウトで、ほぼ隔日ペースで
    // 発生していた（無関係な変更のPRも巻き込んで手動マージ判断コストが発生）。
    // issue #820で判明した根本原因（このテストの最初の「次の札」はプリフェッチの
    // 恩恵を受けられず、実行頻度が低いこのカテゴリでは毎回Pollyの実合成を
    // 待つ構造になっている）はテスト構成上避けがたく、キャッシュのウォームアップや
    // CI側の自動リトライは費用対効果が見合わないとして#820で既に見送り済み。
    // バックエンド側の外部要因（Polly合成レイテンシ）による既知のflakyとして、
    // このタイムアウトに限り無関係な変更のCIを誤って赤くしないよう、
    // 発生時はテスト自体をskip扱いにする（テスト内容自体の検証価値は、
    // 60秒以内に収まった実行回では引き続き確保される）
    try {
      await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 60000 });
    } catch (error) {
      // issue #972参照。バックエンド側の外部要因（Polly合成レイテンシ）による
      // 既知のflakyのみを対象にした条件付きskipで、テスト内容自体を恒久的に
      // 無効化するものではない
      test.skip(true, `Pollyコールドキャッシュ起因の既知のflaky（issue #972）: ${error.message}`);
    }

    // 取った人を記録する（表示中の札に対して）。exact: trueを指定しないと、
    // 参加者登録パネルの削除ボタン（aria-label="けんじを削除"）にも部分一致してしまい、
    // 2要素にマッチしてstrict mode violationになる
    await page.getByRole('button', { name: 'けんじ', exact: true }).click();
    await expect(page.getByRole('button', { name: 'けんじ', exact: true })).toHaveClass(/btn-dark/);
    await captureScreenshot(page, testInfo, 'taker-recorded', '「取った人」としてけんじを記録した状態');

    // もう一度（repeatPhrase）: 読み札カードをクリックして再生をキューに積む
    await page.locator('.yomifuda').click();

    // 停止（stopReading）: 読み上げ中に押しても画面が変わらないことを確認する
    // （issue #755）。もう一度再生分の読み上げが始まっているタイミングで押す
    const stopButton = page.getByRole('button', { name: '停止' });
    await expect(stopButton).toBeEnabled({ timeout: 15000 });
    await stopButton.click();
    await expect(page.locator('.yomifuda-phrase')).toBeVisible();
    // 次の操作前に、停止処理が完全に完了する（isReadingがfalseに戻る）のを待つ
    await expect(stopButton).toBeDisabled({ timeout: 15000 });

    // 次の札へ進めてから、これまでに読み上げた札の履歴を確認する。
    // 直前の「停止」がstartTimeRefをリセットする（issue #755のコメント参照）ため、
    // この遷移では結果画面（所要時間）を経由せず直接次の札へ進む
    await nextButton.click();
    await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 30000 });
    await page.getByText(/これまでに読み上げた札を表示する/).click();
    await expect(page.getByRole('heading', { name: 'これまでに読み上げた札' })).toBeVisible();
    await expect(page.locator('.list-group-item').first()).toBeVisible();
    await captureScreenshot(page, testInfo, 'history-view', 'これまでに読み上げた札の履歴を開いた状態');
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});

// issue #1289対応: エンジニア向けdivisionの結果表示（ResultCard.jsx、.yomifuda-container
// でラップされる管理者側の表示）は、解説文が長い場合に「所要時間」「解説」が札の枠
// （.yomifuda）からはみ出す不具合があった。.yomifuda-container固定サイズの箱の中で
// .yomifudaがheight: 100%固定だったため、中身がその高さを超えてもクリップされずに
// 視覚的に枠の外へあふれていた（App.css、min-height: 100%へ変更して修正）。
// 「Git大ピンチ」カテゴリは全40札が解説付き（最短46文字・最長116文字）のため、
// どの札が出ても確実に長めの解説を伴う結果画面を再現できる回帰テストとして使う
test('engineer division result screen keeps long explanation text within the card frame (issue #1289)', async ({ browser }, testInfo) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  try {
    await page.goto('/');
    await page.getByText('エンジニア向け').click();
    await page.getByRole('button', { name: /Git大ピンチ/ }).click();
    await page.getByRole('button', { name: 'かるたを始める' }).click();

    const nextButton = page.getByRole('button', { name: '次の札' });
    await expect(nextButton).toBeVisible();
    await nextButton.click();

    // issue #972と同じ既知のflaky（Git大ピンチは実行頻度が低くPollyコールド
    // キャッシュを踏みやすい）のため、同じ条件付きskip方針に倣う
    try {
      await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 60000 });
    } catch (error) {
      // バックエンド側の外部要因（Polly合成レイテンシ）による既知のflaky（issue #972）
      // のみを対象にした条件付きskipで、このテスト内容自体を恒久的に無効化するものではない
      test.skip(true, `Pollyコールドキャッシュ起因の既知のflaky（issue #972）: ${error.message}`);
    }

    // もう一度「次の札」を押すと、直前の札の結果（所要時間・解説）が表示される。
    // この遷移は音声合成を伴わないため短いタイムアウトで足りる
    await nextButton.click();
    await expect(page.getByText('所要時間')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('解説')).toBeVisible();

    // 枠（.yomifuda）の中身が枠の外へあふれていないこと（scrollHeightが
    // clientHeightを超えないこと）を回帰的に検証する
    const card = page.locator('.yomifuda-container .yomifuda');
    await expect(card).toBeVisible();
    const overflow = await card.evaluate((el) => el.scrollHeight - el.clientHeight);
    expect(overflow).toBeLessThanOrEqual(1);

    await captureScreenshot(page, testInfo, 'engineer-result-long-explanation', 'エンジニア向け：解説が長い結果画面が札の枠内に収まっている状態');
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});

// issue #2780: トラブルでリロードしても、どこまで読んだかを一定時間残す。ゲーム中に、
// 読み上げ済みを最初へ戻すこともできる。読み上げ済みの枚数は、タブを閉じても残る
// localStorageへ、最後の変更から6時間だけ置く（期限切れの境界は、単体テストで確かめる）
test('read count survives a reload, and the reset button returns it to zero after confirming (issue #2780)', async ({ browser }, testInfo) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  try {
    await page.goto('/');
    await page.getByText('こども向け').click();
    await page.getByRole('button', { name: /おばけかるた/ }).click();

    const nextButton = page.getByRole('button', { name: '次の札' });
    await expect(nextButton).toBeVisible();
    await expect(page.getByText('読み上げ済み 0 / 全45枚')).toBeVisible();

    await nextButton.click();
    // /get-phraseはPolly合成（未キャッシュ時）・Lambdaコールドスタートを伴うことがある
    await expect(page.locator('.yomifuda-phrase')).toBeVisible({ timeout: 30000 });
    await expect(page.getByText('読み上げ済み 1 / 全45枚')).toBeVisible();

    // トラブルでのリロードを模擬する。URLがカテゴリを保持しているため、同じ読み上げ画面へ戻る
    await page.reload();
    await expect(page.getByText('読み上げ済み 1 / 全45枚')).toBeVisible({ timeout: 15000 });
    await captureScreenshot(page, testInfo, 'read-count-after-reload', 'リロード後も、読み上げ済みの枚数が残っている状態');

    // リセットは、確認のダイアログを挟む。やめたときは、枚数が変わらない
    await page.getByRole('button', { name: '読み上げ済みをリセット' }).click();
    await expect(page.getByText('読み上げ済みをリセットしますか？')).toBeVisible();
    await captureScreenshot(page, testInfo, 'reset-read-history-confirm', '読み上げ済みのリセットの確認ダイアログ');
    await page.getByRole('button', { name: 'キャンセル' }).click();
    await expect(page.getByText('読み上げ済み 1 / 全45枚')).toBeVisible();

    await page.getByRole('button', { name: '読み上げ済みをリセット' }).click();
    await page.getByRole('button', { name: 'リセットする' }).click();
    await expect(page.getByText('読み上げ済み 0 / 全45枚')).toBeVisible();
    await expect(page.getByRole('button', { name: '読み上げ済みをリセット' })).toHaveCount(0);

    // リセット後にリロードしても、0枚のまま
    await page.reload();
    await expect(page.getByText('読み上げ済み 0 / 全45枚')).toBeVisible({ timeout: 15000 });
    await captureScreenshot(page, testInfo, 'read-count-reset', '読み上げ済みをリセットした後の読み上げ画面');
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});

// issue #474/#576対応: PrintEfudaViewの取得失敗・再試行の分岐は新規追加時点で
// E2Eの実カバレッジが無かったため、page.routeでget-phrases-listを意図的に失敗
// させて検証する（本番バックエンドを実際に落とすわけではなく、ブラウザ側の
// ネットワーク層でのみ失敗を模擬する）
test('print-efuda view shows an error with a retry button when the phrase list fails to fetch, and recovers after retrying (issue #474)', async ({ browser }, testInfo) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await startCoverage(page);
  await startCspWatch(page);

  let shouldFail = true;
  await page.route('**/get-phrases-list*', async (route) => {
    if (shouldFail) {
      await route.fulfill({ status: 500, body: 'error' });
    } else {
      await route.continue();
    }
  });

  try {
    await page.goto('/');
    await page.getByText('こども向け').click();
    // こども向けは1タップで即座に読み上げ画面へ遷移する
    await page.getByRole('button', { name: /おばけかるた/ }).click();

    await page.getByText('絵札を印刷する').click();
    // 画面内のエラー表示（exact）。全カテゴリ取得失敗時は、通知（トースト、issue #2190）も出る
    await expect(page.getByText('かるたデータの取得に失敗しました。', { exact: true })).toBeVisible();
    await expect(page.getByRole('alert')).toContainText('かるたデータの取得に失敗しました。もう一度お試しください。');
    await expect(page.getByText('読み込み中...')).not.toBeVisible();
    await captureScreenshot(page, testInfo, 'print-efuda-fetch-error', '絵札印刷画面：かるたデータの取得に失敗しエラー表示になった状態');

    shouldFail = false;
    await page.getByRole('button', { name: '再試行する' }).click();
    await expect(page.locator('.efuda-card-text').first()).toBeVisible({ timeout: 10000 });
    await captureScreenshot(page, testInfo, 'print-efuda-fetch-retry-recovered', '絵札印刷画面：再試行によりかるたデータが表示された状態');
  } finally {
    await stopCoverage(page, testInfo);
    await closeContext(context);
  }
});
