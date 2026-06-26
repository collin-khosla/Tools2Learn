# Tools2Learn

A platform containing study tools to help students learn faster, study smarter, and stay organized. Built with a modular plugin architecture for easy extensibility.

## Features

- **Modular Plugin Architecture** — Add new tools by creating a folder with config + component
- **Clean, Fast UI** — Early-2000s aesthetic: minimal, functional, lightweight
- **Privacy-First** — No accounts, no tracking, data stays in your browser
- **Production Ready** — Next.js 15, TypeScript, Tailwind CSS

## Current Tools

| Tool | Category | Description |
|------|----------|-------------|
| Study Timer | Productivity | Pomodoro-style focus timer |
| Flashcards | Study | Spaced repetition flashcard system |
| Quiz Maker | Study | Create and take practice quizzes |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd tools2learn
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── tools/
│   │   ├── page.tsx       # Tool directory
│   │   └── [toolId]/      # Dynamic tool pages
│   ├── about/page.tsx     # About page
│   ├── contact/page.tsx   # Contact page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── ToolCard.tsx
│   └── layout/            # Layout components
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       ├── MainLayout.tsx
│       └── ToolPageTemplate.tsx
├── lib/                   # Core utilities
│   ├── tool-registry.ts   # Plugin registry
│   └── utils.ts           # Helper functions
├── tools/                 # Tool plugins (auto-imported)
│   ├── index.ts           # Tool imports
│   ├── study-timer/
│   ├── flashcards/
│   └── quiz-maker/
└── types/
    └── tool.ts            # TypeScript definitions
```

## Adding a New Tool

1. Create a folder in `src/tools/your-tool-name/`
2. Create `index.ts` to register the tool:

```typescript
// src/tools/your-tool-name/index.ts
import { registerTool } from '@/lib/tool-registry';
import type { ToolModule, ToolConfig } from '@/types/tool';
import YourTool from './YourTool';

const config: ToolConfig = {
  id: 'your-tool-name',
  name: 'Your Tool',
  description: 'Short description for cards',
  longDescription: 'Longer description for tool page',
  category: 'study', // or writing, math, science, productivity, test-prep, language, other
  icon: 'book', // icon name
  route: '/tools/your-tool-name',
  featured: true, // appears on homepage
  version: '1.0.0',
  tags: ['tag1', 'tag2'],
};

const yourTool: ToolModule = {
  config,
  component: YourTool,
};

registerTool(yourTool);
```

3. Create `YourTool.tsx` with the tool's UI component
4. Add import to `src/tools/index.ts`:

```typescript
import '@/tools/your-tool-name';
```

The tool will automatically appear in:
- Homepage featured section (if `featured: true`)
- Tool directory with search/filter
- Category pages
- Related tools on other tool pages

## Tool Configuration Options

```typescript
interface ToolConfig {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  description: string;           // Short description
  longDescription?: string;      // Longer description
  category: ToolCategory;        // Category for filtering
  icon: string;                  // Icon name
  route: string;                 // URL route
  featured: boolean;             // Show on homepage
  version: string;               // Version for cache busting
  author?: string;               // Author name
  tags?: string[];               // Search tags
  estimatedTime?: number;        // Minutes per session
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  beta?: boolean;                // Beta badge
  metadata?: Record<string, unknown>; // Custom data
}
```

## Design System

The design follows an early-2000s aesthetic:
- White/light gray backgrounds
- Thin borders (1px)
- Classic blue links (`#1E5CB3`)
- Compact spacing
- System fonts (no web fonts)
- Minimal shadows
- Subtle hover states

### Color Palette

```css
--primary: #1E5CB3;        /* Main blue */
--primary-hover: #184A94;  /* Hover state */
--primary-light: #E8F0FA;  /* Light backgrounds */
--accent: #FFEB3B;         /* Yellow accent */
--border: #D0D0D0;         /* Standard borders */
--muted: #666666;          /* Muted text */
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Static Export

Add to `next.config.js`:
```javascript
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};
```

Then run `npm run build` and deploy the `out/` folder.

## License

MIT License — feel free to use for learning or commercial projects.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add your tool following the plugin architecture
5. Submit a pull request

See `CONTRIBUTING.md` for detailed guidelines.
# Hello
# tools2learn
