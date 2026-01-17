# The Acoustics of Ancient Indian Temples

A visually stunning, modern website exploring the intersection of ancient Indian temple architecture, sound science, and spirituality.

## Features

- **Cinematic Hero Section** - Full-screen hero with animated sound waves
- **Science of Temple Acoustics** - Interactive explanations of resonance, reverberation, and frequency
- **Architectural Elements** - Detailed breakdown of Garbhagriha, Shikhara, Mandapa, and more
- **Case Studies** - Interactive exploration of famous temples:
  - Brihadeeswarar Temple
  - Meenakshi Temple
  - Konark Sun Temple
  - Vitthala Temple (Musical Pillars)
- **Modern Science Validation** - Connections to cymatics, neuroscience, and architectural acoustics
- **AI Chatbot** - Context-aware chatbot trained on temple acoustics knowledge
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion powered animations throughout

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Canvas**: Custom sound wave visualizations

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
ikswebs/
├── app/
│   ├── globals.css          # Global styles and Tailwind config
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Hero.tsx             # Hero section with sound waves
│   ├── SoundWaves.tsx       # Animated sound wave canvas
│   ├── Introduction.tsx     # Nada Brahma introduction
│   ├── ScienceSection.tsx   # Science of acoustics
│   ├── ArchitecturalElements.tsx  # Temple elements
│   ├── CaseStudies.tsx      # Temple case studies
│   ├── ModernScience.tsx    # Modern science connections
│   ├── Chatbot.tsx          # AI chatbot component
│   └── Footer.tsx           # Footer with quotes
├── lib/
│   └── chatbotKnowledge.ts  # Chatbot knowledge base
└── public/                  # Static assets
```

## Design Philosophy

The website blends:
- **Ancient Indian Heritage** - Sacred geometry, Sanskrit terminology
- **Sound Science** - Acoustics, frequency, resonance
- **Modern Minimal Luxury** - Dark theme with warm gold/sandstone/copper accents
- **Glassmorphism** - Frosted glass effects throughout

## Chatbot

The chatbot uses a local knowledge base (no external API) trained on:
- Temple acoustics
- Architectural elements
- Sound science concepts
- Specific temple case studies
- Nada Brahma philosophy

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:
- `primary` - Gold/orange tones
- `sandstone` - Warm beige/sand tones
- `copper` - Rust/copper accents
- `dark` - Dark theme backgrounds

### Chatbot Knowledge

Add to `lib/chatbotKnowledge.ts` to expand the chatbot's knowledge base.

## License

Educational project for showcasing ancient wisdom and modern science.

---

Built with reverence for ancient Indian temple architecture and the science of sound.
