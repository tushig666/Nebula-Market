# NEBULA Markets | Synthetic Alpha Intelligence Terminal

Advanced market intelligence terminal featuring synthetic alpha simulation and sentiment transformers. Powered by Genkit and Firebase.

[日本語の解説は下にあります](#japanese) | [Монгол хэл дээрх тайлбар доор байна](#mongolian)

---

## 🚀 Overview

NEBULA Markets is a high-performance market intelligence dashboard designed for the next generation of analysts. It combines real-time synthetic data simulation with cutting-edge AI reasoning to extract "Alpha" from raw market intelligence.

## ✨ Key Features

- **Synthetic Alpha Engine**: Real-time simulated market data with mathematical drift and volatility modeling, providing a live terminal experience without external API dependencies.
- **Macro Intelligence Stream**: An AI-powered feed (Genkit + Gemini 2.5 Flash) that processes raw news into critical "Whale Alerts" and semantic takeaways.
- **Sentiment Transformer**: A neural analysis tool that allows users to paste raw text and extract predictive scores and clustered topics.
- **Global Asset Heatmap**: Live visualization of sector performance and retail sentiment across major industries.
- **Psychological Index**: Real-time Fear & Greed oscillator tracking market psychology.
- **Trading Protocol**: Integrated panel for simulated asset execution (Buy/Sell) with instant feedback.
- **Secure Identity**: Full Firebase Authentication (Email/Google) and Firestore-backed user profile management.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI/LLM**: Genkit with Gemini 2.5 Flash
- **Backend**: Firebase Authentication & Cloud Firestore
- **Styling**: Tailwind CSS & ShadCN UI
- **Visualization**: Recharts & Lucide Icons
- **Language**: TypeScript

---

<a name="japanese"></a>

# NEBULA Markets | シンセティック・アルファ・インテリジェンス・ターミナル

シンセティック・アルファ・シミュレーションと感情トランスフォーマーを搭載した、次世代市場インテリジェンス・ターミナル。Genkit と Firebase を活用。

## 🚀 概要

NEBULA Markets は、次世代のアナリスト向けに設計された高性能な市場インテリジェンス・ダッシュボードです。リアルタイムの合成データシミュレーションと最先端の AI 推論を組み合わせ、生のインテリジェンスから「アルファ（超過収益）」を抽出します。

## ✨ 主な機能

- **シンセティック・アルファ・エンジン**: 数学的なドリフトとボラティリティ・モデルを使用したリアルタイム市場データ・シミュレーション。
- **マクロ・インテリジェンス・ストリーム**: AI（Genkit + Gemini 2.5 Flash）を活用し、生のニュースを「ホエール・アラート（大口動向）」や意味論的な要約に変換。
- **感情トランスフォーマー**: テキストを貼り付けるだけで、予測スコアやトピックのクラスタリングを抽出するニューラル分析ツール。
- **グローバル・ヒートマップ**: 主要産業のセクター別パフォーマンスとリテール感情をリアルタイムで可視化。
- **心理指数**: 市場心理を追跡するリアルタイムの「強気・弱気（Fear & Greed）」オシレーター。
- **トレーディング・プロトコル**: 即時フィードバック機能を備えた、資産の売買を模擬実行するための統合パネル。
- **セキュア・アイデンティティ**: Firebase Authentication と Firestore によるユーザープロファイル管理。

---

<a name="mongolian"></a>

# NEBULA Markets | Синтетик Альфа Интеллиженс Терминал

Синтетик альфа симуляци болон сэтгэл хөдлөлийн трансформатор бүхий зах зээлийн дэвшилтэт тагнуулын терминал. Genkit болон Firebase-аар тоноглогдсон.

## 🚀 Тойм

NEBULA Markets бол дараагийн үеийн шинжээчдэд зориулсан өндөр гүйцэтгэлтэй зах зээлийн тагнуулын хяналтын самбар юм. Энэ нь бодит цагийн синтетик өгөгдлийн симуляцийг хамгийн сүүлийн үеийн AI учир шалтгааны тайлбартай хослуулан түүхий өгөгдлөөс "Альфа"-г гаргаж авдаг.

## ✨ Гол онцлогууд

- **Синтетик Альфа Хөдөлгүүр**: Математик дрифт болон хэлбэлзлийн загварчлал бүхий бодит цагийн зах зээлийн өгөгдөл. Гадны API-аас хамааралгүйгээр шууд терминал ашиглах боломжийг олгоно.
- **Макро Тагнуулын Урсгал**: AI-аар ажилладаг (Genkit + Gemini 2.5 Flash) мэдээний урсгал бөгөөд түүхий мэдээг "Whale Alerts" болон гол дүгнэлтүүд болгон боловсруулдаг.
- **Сэтгэл Хөдлөлийн Трансформатор**: Түүхий текстийг шинжилж, таамаглах оноо болон сэдвийн бүлэглэлийг гаргаж авдаг нейрон шинжилгээний хэрэгсэл.
- **Глобал Актив Хитмап**: Салбарын гүйцэтгэл болон жижиглэнгийн сэтгэл хөдлөлийг бодит цаг хугацаанд дүрслэн харуулдаг.
- **Сэтгэл Зүйн Индекс**: Зах зээлийн сэтгэл зүйг хянах бодит цагийн "Fear & Greed" осциллятор.
- **Арилжааны Протокол**: Актив худалдан авах/зарах (Buy/Sell) симуляци хийх нэгдсэн самбар.
- **Аюулгүй Танилт**: Firebase Authentication болон Firestore-д суурилсан хэрэглэгчийн профайлын удирдлага.

---

## 🛠️ Getting Started

1. **Firebase Setup**:
   - Enable Email/Password and Google Auth in the Firebase Console.
   - Create a Cloud Firestore database in production mode.
2. **AI Setup**:
   - Ensure your Gemini API Key is configured in your environment.
3. **Run**:
   ```bash
   npm run dev
   ```