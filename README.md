# KisanSetu AI

Your AI Agricultural Officer — available 24/7.

KisanSetu AI is a professional SaaS-grade AI platform that helps farmers with crop diseases, pest attacks, fertilizer recommendations, government schemes, and farming guidance through an intuitive, modern interface.

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS + Framer Motion
- **AI**: Google Gemini 2.0 Flash (via `@google/generative-ai`)
- **Routing**: React Router v6
- **Deployment**: Vercel-ready

## Features

### 1. Kisan AI (Farming Copilot)
Chat interface with an AI agricultural officer that speaks Hindi, English, and Hinglish. Get crop advice, fertilizer guidance, pest management, water management, and seasonal recommendations. Includes chat history, typing indicators, suggested prompts, NLP intent detection, and copyable markdown responses.

### 2. Crop Disease Analyzer
Upload a crop image and Gemini Vision analyzes it to identify diseases with confidence scores, symptoms, causes, treatment plans, prevention tips, and urgency levels.

### 3. Government Scheme Assistant
Browse and search government agricultural schemes with filters for category and type. Each scheme includes eligibility, benefits, required documents, and application process details.

### 4. Smart Dashboard
Analytics dashboard showing total analyses, consultations, available schemes, and recent activities with beautiful glass-morphism cards.

### 5. Knowledge Center
Searchable farming guides organized by crop categories (Rice, Wheat, Maize, Vegetables, Fruits) with detailed markdown content.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Gemini API key (optional — app works with simulated responses)

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd kisansetu

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

The app works **without** a Gemini API key using simulated responses for demo purposes. Set the key to enable real AI responses.

Get a free API key at: https://aistudio.google.com/apikey

## Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Set `VITE_GEMINI_API_KEY` as an environment variable in the Vercel dashboard.

### Build

```bash
npm run build
```

Output is in the `dist/` directory.

## Project Structure

```
src/
├── components/
│   ├── landing/          # Landing page sections
│   │   ├── Hero.jsx      # Animated stats, gradient backgrounds
│   │   ├── Features.jsx  # Redirect cards on click
│   │   ├── HowItWorks.jsx
│   │   ├── Impact.jsx    # Animated count-up stats
│   │   ├── Testimonials.jsx # Mobile carousel + desktop grid
│   │   └── FAQ.jsx       # Searchable accordion
│   ├── layout/           # Layout components
│   │   ├── Header.jsx    # Responsive, scroll-aware, active indicator
│   │   ├── Footer.jsx    # Scroll-to-top button
│   │   └── Layout.jsx    # Page transitions
│   └── ui/               # Reusable UI components
│       ├── Button.jsx    # 5 variants, loading state
│       ├── ErrorBoundary.jsx
│       ├── GlassCard.jsx # Shine effect, hover lift, glow
│       ├── Input.jsx     # Supports textarea, label, error state
│       └── Skeleton.jsx  # 5 skeleton variants
├── data/                 # Static datasets
│   ├── schemes.json      # 12 government schemes
│   ├── guides.json       # 5 detailed farming guides (markdown)
│   └── testimonials.json # 6 farmer testimonials
├── lib/
│   └── gemini.js         # Gemini AI + NLP + bilingual fallback
├── pages/
│   ├── Home.jsx
│   ├── KisanAI.jsx       # Renamed from Copilot
│   ├── DiseaseAnalyzer.jsx # Chemical/Organic tabs
│   ├── Schemes.jsx       # Bookmark support
│   ├── Dashboard.jsx     # Animated counters, weather tips
│   └── KnowledgeCenter.jsx # Inline markdown viewer
├── App.jsx               # Lazy loading + ErrorBoundary + ScrollToTop
├── main.jsx              # Entry point
└── index.css             # 100+ custom utility classes
```

## Design

- **Theme**: Modern agriculture with green/emerald/blue palette
- **Components**: Glassmorphism, gradient borders, smooth animations
- **Typography**: Inter font family
- **Icons**: Lucide React
- **Responsive**: Mobile, tablet, and desktop

## License

MIT
