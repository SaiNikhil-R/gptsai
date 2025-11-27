# ALL.IN.ONE.AI - AI Assistant Platform

This is a modern AI chat assistant built with Next.js 16, featuring a beautiful UI powered by Assistant UI components and Google Gemini AI.

## 🚀 Deployment to Vercel

### Prerequisites
- A [Vercel account](https://vercel.com)
- A [Google AI API key](https://aistudio.google.com/app/apikey)

### Steps to Deploy

1. **Push your code to GitHub** (or connect your Git repository)

2. **Import project on Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your repository
   - Select the `my-app` folder as the root directory

3. **Configure Environment Variables**:
   - In your Vercel project dashboard, go to Settings → Environment Variables
   - Add a new environment variable:
     - Name: `GOOGLE_GENERATIVE_AI_API_KEY`
     - Value: Your Google AI API key (get it from [Google AI Studio](https://aistudio.google.com/app/apikey))
     - Environment: Production (and Preview if you want it for preview deployments)

4. **Deploy**:
   - Vercel will automatically detect Next.js and deploy
   - Your app will be live at `https://your-project-name.vercel.app`

## 🛠️ Local Development

First, add your Google AI API key to `.env.local` file:

```bash
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key_here
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

## 📋 Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI**: Assistant UI + Radix UI + Tailwind CSS
- **AI**: Google Gemini AI via Vercel AI SDK
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **TypeScript**: Full type safety
- **Deployment**: Vercel (optimized configuration included)

## 🔧 Configuration

The app includes optimized configuration for Vercel deployment:
- `vercel.json` - Vercel-specific settings
- `next.config.ts` - Next.js production optimizations
- Standalone output for better performance

## 🎯 Features

- Modern AI chat interface
- Responsive design
- Thread management
- Real-time streaming responses
- Error handling
- Production-ready deployment

Built for seamless AI conversations with a beautiful, modern interface.
