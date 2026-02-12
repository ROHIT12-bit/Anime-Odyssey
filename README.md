# 🌌 Anime Odyssey

**Anime Odyssey** is a premium, fully animated anime streaming platform built with Next.js 15, Framer Motion, and the AniList GraphQL API. Designed for a cinematic viewing experience with a glassmorphic aesthetic.

Built by **Rioshin** ([https://github.com/Rioshin2025](https://github.com/Rioshin2025))

## ✨ Features

- 🎬 **Premium Video Player**: Integrated with Artplayer for a high-end streaming experience.
- 🎭 **Cinematic Animations**: Smooth transitions and hover effects using Framer Motion.
- 🔍 **Powerful Search**: Search through thousands of titles via AniList integration.
- 📅 **Airing Schedule**: Keep track of the latest releases in real-time.
- ❤️ **Favorites & Watchlist**: Save your favorite anime to your personal collection (powered by MongoDB).
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- 🎨 **Glassmorphic UI**: High-end design with blurred backgrounds and neon accents.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API**: AniList GraphQL API & Consumet API
- **Database**: MongoDB (via Mongoose)
- **Player**: Artplayer

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- MongoDB URI

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Rioshin2025/anime-odyssey.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

The project includes a Playwright test suite for core functionality.

```bash
npx playwright test
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Made with ❤️ by Rioshin*
