# Just for You, Aaru ♡

A gentle, photo-free romantic letter website made by Rohan for Aaru's birthday on **13 January 2027**.

## Run locally

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before deploying publicly

Use the latest patched release in the supported Next.js 16.5 line. The project allows patch updates within that line; check the official [Next.js security news](https://nextjs.org/blog/security), then install the latest patched release and run the checks below before deployment.

```bash
npm install next@latest eslint-config-next@latest
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Personalising the content

All personal copy and the birthday date live in one place:

`src/content/love-letter.ts`

The 13 letter paragraphs are preserved exactly as supplied. Keep their wording and punctuation unchanged if you want the original message to remain verbatim.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS 4 (via the PostCSS plugin)
- Motion for React
- Custom CSS and inline SVG decorations

There are no photographs, stock images, external image assets, autoplay audio, analytics, or third-party font requests. The page respects reduced-motion preferences.
