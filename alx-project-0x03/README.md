# Splash App (ALX Project 0x03)

A Next.js (Pages Router) + TypeScript + Tailwind CSS app that practises layouts, reusable components and imperative routing with `useRouter`.

| Page | What it does |
| --- | --- |
| `/` | Landing page; buttons route with `router.push` |
| `/generate-text-ai` | Prompt form for text generation (AI API not connected yet) |
| `/text-to-image` | Prompt form for image generation (AI API not connected yet) |
| `/counter-app` | Counter with increment, decrement and reset |
| any other URL | Custom 404 page with a link home |

Every page shares the `Layout` (header and footer) from `components/layouts`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```
