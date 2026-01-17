# Quick Start Guide

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

- **`app/`** - Next.js app directory (layout, pages, global styles)
- **`components/`** - React components for each section
- **`lib/`** - Chatbot knowledge base
- **Configuration files** - Tailwind, TypeScript, Next.js configs

## Key Features

✅ **Hero Section** - Animated sound waves and cinematic intro
✅ **Introduction** - Nada Brahma philosophy explained
✅ **Science Section** - Interactive acoustic concepts with formulas
✅ **Architecture** - 6 architectural elements detailed
✅ **Case Studies** - 4 famous temples with tabbed navigation
✅ **Modern Science** - Connections to cymatics, neuroscience
✅ **Chatbot** - AI-style Q&A on temple acoustics
✅ **Footer** - Rotating quotes and navigation

## Chatbot

The chatbot uses a local knowledge base (no API required) and can answer questions about:
- Temple bells and their frequencies
- Ancient builder knowledge
- Musical pillars
- Nada Brahma concept
- Resonance and reverberation
- Specific temples
- Acoustic concepts

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme.

### Chatbot Knowledge
Add to `lib/chatbotKnowledge.ts` to expand the chatbot's knowledge.

### Content
Each section component is in `components/` and can be easily modified.

## Build for Production

```bash
npm run build
npm start
```

## Notes

- All images use placeholder URLs from Unsplash - replace with your own images if needed
- The chatbot is fully client-side with no external dependencies
- All animations use Framer Motion
- Fully responsive design for mobile, tablet, and desktop

Enjoy exploring the acoustics of ancient Indian temples! 🕉️
