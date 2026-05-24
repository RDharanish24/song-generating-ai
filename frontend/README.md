# SongCraft Frontend

Modern, AI-powered music generation platform built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or newer
- npm or yarn package manager

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build & Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Landing page with hero & form
│   │   ├── layout.tsx          # Root layout
│   │   ├── globals.css         # Global styles
│   │   └── song/[id]/          # Dynamic song detail page
│   ├── components/
│   │   ├── SongForm.tsx        # Main form with validation
│   │   ├── Player.tsx          # Audio player
│   │   └── Lyrics.tsx          # Lyrics display
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   └── lib/
│       ├── api.ts              # API helper functions
│       └── types.ts            # API types
├── .env.local                  # Environment variables
├── tailwind.config.ts          # Tailwind CSS config
├── tsconfig.json               # TypeScript config
└── package.json
```

## 🎨 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **HTTP Client:** Axios

## 📝 Features

- ✨ Beautiful, modern dark theme (Spotify/Apple Music inspired)
- 🎯 Comprehensive form with validation
- 📱 Fully responsive design
- ♿ Accessible components
- 🎭 Smooth animations and transitions
- 📦 Type-safe with TypeScript

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🎵 Form Fields

The song creation form collects:

1. **Recipient's Name** - Who is this song for?
2. **Occasion** - Birthday, Anniversary, Apology, Just Because, Other
3. **Music Genre/Style** - Acoustic Pop, Lo-Fi, Upbeat Rock, R&B, Country
4. **Specific Details & Memories** - Inside jokes, special moments, personalization details

## 🧪 Testing the Form

1. Fill out all required fields
2. Click "Create My Song"
3. Check the browser console to see the payload
4. The button shows "Tuning instruments..." while processing

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔗 API Integration

The frontend is ready to connect to the FastAPI backend. Update `src/lib/api.ts` to point to your backend when it's ready.

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Lucide Icons](https://lucide.dev)
