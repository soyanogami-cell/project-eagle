# Devpost 提出用回答下書き (Google for Startups AI Agents Challenge - Track 2)

以下は、Devpostの各入力項目に対応する英文および日本語訳です。文字数制限等も考慮して最適化しています。

---

### 1. Problem to solve (解決したい課題)
> **【日本語訳】**
> 語学学習者（JLPT、英検、TOEIC）は、高額な個人レッスンなしでは、双方向でリアルタイムな対話練習や発音評価、文脈に応じたフィードバックを得るのが難しい状況にあります。また、初期段階のAIエージェントのプロトタイプを本番運用に移行する際、クライアントサイドでのAPIキーの露出や、クォータの不正利用、データベースルールの脆弱性など、セキュリティ上の重大な課題が存在していました。

**【入力用英文】**
```text
Language learners (JLPT, Eiken, TOEIC) struggle to access affordable, interactive, and personalized speaking practice, pronunciation evaluations, and writing feedback. At the same time, transitioning early-stage AI prototypes to production-grade applications poses severe security and reliability challenges, such as exposed client-side API keys, vulnerable database access rules, and API quota abuse risks.
```

---

### 2. Our solution (ソリューション・エージェントの仕組み)
> **【日本語訳】**
> Soya Project Eagleは、語学学習を没入感のある旅に変えるゲーム性の高い語学学習プラットフォームです。リアルタイムのAIスピーキングシミュレーション、発音評価、ボキャブラリードリル、構造化出力を活用した日記添削（Lines Diary）を提供します。私たちのエージェントは、すべてのプロンプトとAPI実行を安全なFirebase AI Logic SDKを通じてバックエンド側でカプセル化しています。また、世界中からアクセスしやすいよう、リアルタイムのUI言語スイッチャー（日本語/英語）も実装しています。

**【入力用英文】**
```text
Soya Project Eagle is a gamified language-learning platform offering real-time AI speaking simulations, pronunciation grading, vocabulary drills, and dynamic diary corrections (Lines Diary). Powered by Gemini 3.5 Flash integrated via the secure Firebase AI Logic SDK, the app encapsulates all prompt templates and API executions within a secured, authenticated backend. It also features a real-time UI language switcher (JA/EN) for global accessibility.
```

---

### 3. Technologies used (使用したテクノロジー)
> **【日本語訳】**
> Firebase AI Logic SDK、Gemini 3.5 Flash、Firebase Firestore、Firebase Authentication、Firebase Hosting、React、Tailwind CSS、Stripe API、Resend API、Kuroshiro/Kuromoji（日本語解析用npmパッケージ）、fluent-ffmpeg（音声処理用）。

**【入力用英文】**
```text
Firebase AI Logic SDK, Gemini 3.5 Flash, Firebase Firestore, Firebase Authentication, Firebase Hosting, React (Frontend), Tailwind CSS, Stripe API (billing), Resend API (transactional notifications), Kuroshiro/Kuromoji npm packages (Japanese text parsing), and fluent-ffmpeg (audio processing).
```

---

### 4. Data sources (データソース)
> **【日本語訳】**
> ユーザープロファイル、学習履歴（学習日数、ポイント、修了ユニット）、購読プランの状態を保存するFirestoreデータベース、および標準的な語学カリキュラム（JLPT模擬試験N1〜N5および英検模擬試験1級〜5級）をマッピングした構造化JSONファイル。

**【入力用英文】**
```text
Firestore databases storing user profile records, learning progress (streaks, daily points, and completed units), subscription states, and custom structured JSON files mapping standard language curricula (JLPT mock exams N1-N5 and Eiken test items Grade 1-5).
```

---

### 5. Findings and learnings (気づきと学び)
> **【日本語訳】**
> クライアント側での直接的なAPIフェッチを公式のFirebase AI Logic SDKに移行することで、APIクレデンシャルを完璧に隠蔽しつつ、フックロジックを大幅に整理できることを発見しました。また、Gemini 3.5 Flashの極めて低いレイテンシにより、リアルタイム音声による発音評価が完全にシームレスになりました。さらに、静的なSEOアセットの一括リリース時にFirebase Hostingのストレージ容量制限に直面しましたが、ビルド時の除外ルールを適切に設定することで、デプロイ容量を80%削減して解決に導きました。

**【入力用英文】**
```text
We discovered that migrating direct client-side fetches to the official Firebase AI Logic SDK drastically cleaned up our hooks while entirely securing our AI credentials. We were amazed by the ultra-low latency of Gemini 3.5 Flash, making real-time voice-interactive pronunciation grading feel completely seamless. Additionally, we navigated Firebase Hosting storage quota limits during bulk releases of static SEO assets by implementing strict configuration ignore rules, reducing our deployment bundle size by 80%.
```

---

### 6. Third-party integrations (サードパーティ連携)
> **【日本語訳】**
> 安全な請求処理とVIPパス購入のためのStripe SDK/API、進捗メール通知のためのResend API、日本語テキスト解析用の標準npmパッケージ（Kuroshiro/Kuromoji）、音声フォーマット変換用のfluent-ffmpeg。使用しているすべての連携について正当な権利および使用許可を保有していることを確認します。

**【入力用英文】**
```text
Stripe SDK/API (for processing secure billing and VIP purchases), Resend API (for transactional emails and user progress notifications), and standard npm packages (Kuroshiro/Kuromoji for Japanese text parsing, fluent-ffmpeg for audio file formatting). We confirm that we have full rights and authorization to use all listed integrations.
```

---

### 7. Critical Agent Platform features and What's missing (エージェントプラットフォームで最も重要だった機能と不足している機能)
> **【日本語訳】**
> クライアント側にAPIキーやプロンプトテンプレートを露出させずにGeminiモデルを実行できる、Firebase AI Logicのセキュアな設計が最も重要でした。一方、現在不足している機能としては、WebクライアントSDKにおけるリアルタイムのストリーミング音声応答への直接的なサポートが挙げられます。音声出力のためにクライアント側でカスタムバイナリハンドラーを実装する必要がありました。

**【入力用英文】**
```text
The most critical feature was Firebase AI Logic's capability to run Gemini models securely without exposing API keys or prompt templates to the client. One thing it is currently missing is direct web-client SDK support for real-time streaming audio responses, which required us to write custom binary chunk handlers for speech output.
```

---

### 8. If you could add one specific API capability or integration that would have saved you 2+ hours of work, what would it be? (開発を2時間以上短縮できたはずの機能 - 255文字以内)
> **【日本語訳】**
> ブラウザの音声Blob（WebM/AAC）をGemini向けフォーマットに自動トランスコードする、SDKネイティブのマイク録音ヘルパー。モバイルでのクロスプラットフォーム録音とペイロードの変換を手動でデバッグするのに、フロントエンド側で2時間以上の追加実装コストがかかりました。

**【入力用英文】**
```text
A native microphone recording helper in the SDK to auto-transcode browser audio blobs (WebM/AAC) into Gemini-ready formats. Debugging cross-platform mobile recording and converting audio payload manually cost us 2+ hours of custom frontend coding.
```

---

### 9. Additional information (追加情報)
> **【日本語訳】**
> Project Eagleは、アクティブユーザーと有料VIP購読者を抱え、本番環境で実際に稼働している語学学習サービスです。コアとなるAIコンポーネントをFirebase AI Logic SDKとGemini 3.5 Flashへアップグレードしたことで、エンタープライズレベルのセキュリティと高いパフォーマンスを達成し、プラットフォームを次のスケールへ進める準備が完全に整いました。

**【入力用英文】**
```text
Project Eagle is a production-live language learning service with active paying subscribers. Upgrading our core AI components to the Firebase AI Logic SDK and Gemini 3.5 Flash has enabled us to achieve enterprise-level security and high performance, making the platform fully ready for scale.
```
