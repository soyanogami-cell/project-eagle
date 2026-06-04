# Android XR Developer Catalyst Program Application Proposal
## Project Eagle: Immersive Spatial Language Learning

This document contains a comprehensive, highly persuasive application proposal for **Project Eagle** to be submitted to the **Android XR Developer Catalyst Program**. It bridges the existing React + Capacitor architecture with cutting-edge spatial computing paradigms enabled by **Project Aura (Wired XR glasses)** and **Intelligent Eyewear (Display & Audio glasses)**.

---

## 📋 Proposal Summary (Overview)

| Item | Details |
| :--- | :--- |
| **Project Name** | Project Eagle XR — Immersive Spatial Language Learning |
| **Target Hardware** | Wired XR Glasses (XREAL Project Aura) & Intelligent Eyewear (Audio/Display glasses) |
| **Core Verticals** | Productivity & Learning / Gaming (Gamified Education) |
| **Key XR Paradigms** | Spatial Co-presence, 3D Hand-Tracking Kanji Sandbox, Contextual Real-world Translation, Spatial Audio |
| **Current Tech Stack** | React, Capacitor, Firebase, Tailwind CSS / Vanilla CSS, Gemini AI API |
| **Proposed XR Tech Stack** | WebXR API (via Capacitor/WebView) / Jetpack XR SDK / Unity (dual-track strategy) |
| **Estimated Launch** | Within 6–9 months of receiving the Developer Kit |

---

## 🇯🇵 日本語版 応募申請書ドラフト (Japanese Application Draft)

以下のセクションをコピー＆ペーストし、応募ポータル（[g.co/dev/catalyst](https://g.co/dev/catalyst)）の入力欄に合わせて調整してご活用ください。

### 1. アプリケーション / プロジェクト概要 (Project Overview)
**プロジェクト名: Project Eagle XR — 空間コンピューティングによる超没入型・多感覚語学学習プラットフォーム**

Project Eagleは、AIをフルに活用し、ゲーミフィケーションと間隔反復学習（Spaced Repetition）を融合させた次世代の語学学習プラットフォームです（現在はiOSアプリおよびWebでサービス提供中、JLPT N5〜N1、TOEIC、実用英会話に対応）。
本プロジェクト「Project Eagle XR」では、Android XRプラットフォームおよびXREAL Project Auraが提供する強固な空間コンピューティング・パススルー技術を活用し、**「従来のスクリーンの壁を取り払い、言語学習をユーザーの居住空間そのものに定着させる」**体験を提供します。

### 2. 空間コンピューティング（XR）をどのように活用するか？ (How will you utilize Spatial Computing/XR?)
Project Eagle XRは、単なる2Dフラット画面の移植に留まらず、以下の3つの主要なXR独自機能（空間パラダイム）を実装します。

1. **伝説のツンデレHR部長「ハルカ」の3D空間コ・プレゼンス (Spatial Co-presence)**
   - 現在2Dのウィジェットとして人気を博している学習サポーターキャラクター「ハルカ」を完全3Dアバター化。空間音声（Spatial Audio）と連動し、ユーザーの部屋に実際に立っているかのように配置します。
   - クイズに正解すると嬉しそうに飛び跳ね、間違えるとツンデレなリアクションで励ましてくれるインタラクティブな「相棒」として、自宅での孤独な語学学習に強力な動機付け（Gamification & Co-presence）をもたらします。
2. **手動トラッキングによる「空間漢字サンドボックス」 (Spatial Kanji & Vocab Sandbox)**
   - ユーザーは手元のコントローラーやハンドトラッキング（Hand-tracking）を使用し、空中に浮かび上がる3D漢字の書き順ガイドを空間上で直接なぞる（トレース）ことができます。
   - ジェスチャー認識とAIがユーザーの筆順や線の美しさをリアルタイム判定。さらに、英単語や文法カードをユーザーの部屋の壁やデスクの上に「物理配置（ピン留め）」することで、家全体を巨大な「記憶の宮殿（Memory Palace）」に変形させ、直感的な長期記憶化を促進します。
3. **対面式AI英会話・ロールプレイング (Immersive Conversational Roleplay)**
   - Gemini APIと音声合成技術を連携させたAIチャットボットが、3Dキャラクター（ハルカや他の会話相手）としてユーザーの前に実寸大で等身大出現。
   - レストランでの注文、ビジネス交渉、入国審査などのシーンに合わせた「仮想パススルー空間」で、目の前にいるキャラクターと目線を合わせながらリアルな英会話・日本語会話のロールプレイングを行い、圧倒的な実践的対話能力を養います。

### 3. スマートグラス / インテリジェント・アイウェアでの革新的な活用 (Vision for Intelligent Eyewear)
軽量ディスプレイ・オーディオグラス向けに、日常に寄り添う「アンビエント（環境適応型）コンテキスト学習」を提供します。
- **リアルタイム物体認識・翻訳オーバーレイ (Contextual World Translation)**
  - スマートグラスのカメラとマルチモーダルAI（Gemini）をバックエンドで連携。ユーザーが日常生活で「コップ」や「机」などの物理オブジェクトに視線を向けると、グラスの隅にその対象物の翻訳（英単語/日本語）、フリガナ、発音記号、および音声再生ボタンがシームレスに浮かび上がります。
  - 机に向かって勉強するのではなく、「生活そのものが語学学習の場になる」という、アイウェアならではの究極のコンテキスト学習を実現します。

### 4. 技術的な実現可能性と開発ロードマップ (Technical Feasibility & Roadmap)
- **現在の資産の最大活用:** 既に堅牢なFirebaseバックエンド、AIによる問題生成・TTSオーディオ配信システム、そして何万行もの高精度なJLPT/TOEIC学習ロジックがReact Web/Capacitor上に構築されています。
- **XRへの段階的アプローチ:**
  - **フェーズ1 (2ヶ月):** Android XRのマルチウィンドウ機能を活用し、既存のProject Eagle (React App) を高品質な2D空間ウィンドウとして実行可能にしつつ、WebXR APIを使用した3Dオブジェクト（ハルカアバターや3Dカード）の投影を統合。
  - **フェーズ2 (3ヶ月):** Jetpack XR SDKまたはUnityを活用し、ハンドトラッキング漢字トレースや、3D空間上でのAI対面ロールプレイ機能をネイティブ実装。
  - **フェーズ3 (2ヶ月):** テストおよびAndroid XR Playストアに向けた最適化、6〜9ヶ月以内の完全リリース。

---

## 🇺🇸 English Version Application Draft (English Application Draft)

This version is optimized for Google/XREAL global reviewers who grade Android XR Catalyst submissions.

### 1. Project Description & Target Audience
**Project Name: Project Eagle XR — Immersive Spatial Language Learning Platform**

Project Eagle is an AI-powered, gamified language learning platform (covering JLPT N5–N1, TOEIC, and conversational English) currently active on iOS and Web. It leverages spaced repetition, AI-driven adaptive feedback, and interactive mascot mechanics to optimize long-term memory.
**Project Eagle XR** will break the barrier of flat screens by transforming the physical environment into a personal language academy. By leveraging the advanced pass-through and spatial computing capabilities of **Android XR** and **XREAL Project Aura**, we aim to make language learning an active, multi-sensory, and physical experience.

### 2. How Your Project Leverages Spatial Computing
Project Eagle XR will feature three foundational spatial computing experiences:

1. **3D Spatial Co-presence of "Haruka" (The legendary Tsundere HR Manager Mascot)**
   - We will transform our beloved 2D mascot "Haruka" into a fully animated 3D spatial companion standing directly in the user’s room. 
   - Using Spatial Audio, Haruka will react dynamically to the user's progress. She will jump and cheer on correct answers, cross her arms in a playful "tsundere" fashion on mistakes, and provide physicalized motivation, mitigating the isolation of self-study.
2. **Interactive "Spatial Kanji Sandbox" (Hand-Tracking & Tracing)**
   - Users can draw and paint Kanji in mid-air using advanced Hand-Tracking. The system will trace stroke order in real-time, using AI to assess stroke precision, speed, and accuracy.
   - Users can physically pin virtual grammar cards and vocabulary modules onto real-world desks or walls, turning their immediate room into a literal "Memory Palace" for spaced repetition learning.
3. **Face-to-Face Immersive AI Conversational Roleplay**
   - Leveraging the Gemini API and spatial speech-to-text/TTS, users will practice Japanese/English by conversing face-to-face with interactive 3D avatars.
   - Whether simulating ordering coffee in a Tokyo café or undergoing a mock interview, spatial co-presence bridges the gap between passive study and active immersion.

### 3. Innovation for Intelligent Eyewear & Audio/Display Glasses
For lightweight, everyday intelligent eyewear, Project Eagle XR introduces **Ambient Contextual Acquisition**:
- **Real-time Object Translation Overlay:** Using the glasses' forward-facing camera and Gemini's multimodal analysis, the app detects real-world physical objects the user is viewing (e.g., a coffee mug, window, chair).
- **Ubiquitous Learning:** It overlays translation cards (Kanji, Furigana, English definition, and audio symbols) in the display periphery without interrupting daily tasks. This turns the physical world into an active dictionary, providing the ultimate situational language acquisition.

### 4. Technical Feasibility & Android XR Roadmap
- **Robust Core Ready:** Project Eagle has a fully functional React + Capacitor architecture with Firebase backend, high-fidelity audio engine, and adaptive AI generation ready.
- **Two-Track XR Strategy:**
  - **Track A (Rapid WebXR/Capacitor Integration):** Using Capacitor’s native bridging to run our robust React application as a spatial 2D pane, while invoking the WebXR API to overlay 3D elements (3D Haruka, floating flashcards) via pass-through.
  - **Track B (Native Jetpack XR / Unity Bridge):** Building a native spatial interface for the Spatial Kanji Sandbox and Immersive Conversational Roleplay, keeping database and AI integrations centralized in our existing Firebase serverless backend.
- **Development Timeline:** 
  - **Month 1–2:** Integration of spatial windows and WebXR prototype.
  - **Month 3–5:** Implementation of 3D Haruka mascot, hand-tracking Kanji Sandbox, and Gemini spatial conversational engine.
  - **Month 6–7:** Optimization for XREAL Project Aura (wired XR glasses) & intelligent eyewear.
  - **Month 8:** Alpha/Beta testing & publishing on the Android XR Google Play Store.

---

## 💡 Key Technical Advice for Your Application

To make your application for the Android XR Catalyst Program stand out and ensure success:

> [!IMPORTANT]
> **Highlight Your Existing Traction:**
> In the application, emphasize that **Project Eagle is NOT a concept, but an active, functional language platform** with an established Firebase backend, comprehensive JLPT N1-N5/TOEIC databases, and high-fidelity audio engines. This reduces the technical risk for Google/XREAL, making you a highly attractive, high-success-probability candidate.

> [!TIP]
> **Leverage Gemini AI Integration:**
> Since the program is backed by Google, emphasizing how you leverage the **Gemini API** for adaptive learning, contextual explanation, and multimodal object translation on intelligent eyewear will align perfectly with Google’s key focus areas.

> [!WARNING]
> **Focus on XREAL Project Aura & Android XR Synergy:**
> Project Aura is a wired glasses system running Android XR. Highlight that your app’s ability to run as a high-fidelity 2D flat panel *side-by-side* with 3D immersive widgets (like 3D Haruka and the Kanji sandbox) is exactly what the Android XR multitasking system is designed to showcase.
