# A Little Forever — for Truchuu Baby ♡

A responsive, interactive proposal experience from Sandeep to Truchuu Baby.

## Run locally

Use Node.js 20.9 or newer.

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000.

## Content edits

All proposal text, four love-story sections, and gallery items are in:

\`src/content/proposal-content.ts\`

The love-story paragraphs are kept as supplied in the brief. Edit the gallery captions and notes in the same file.

## Add real photographs

1. Put personal photographs in \`public/images/\`.
2. In \`src/content/proposal-content.ts\`, change a gallery item's \`image: null\` to a local path such as \`"/images/our-photo-1.jpg"\`.
3. Update that item's \`alt\`, \`caption\`, and \`note\` to describe the actual photograph.

The default gallery uses original abstract illustrations and clearly labelled photo placeholders. It does not invent couple memories or use stock photographs.

## Music

The music switch is off by default and starts a quiet, original ambient motif only after the visitor taps it. It uses the Web Audio API, so there is no external track URL or autoplay. A licensed instrumental can be added later if desired.

## Quality checks

\`\`\`bash
npm run lint
npm run typecheck
npm run build
\`\`\`

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS 4
- Motion for React
- Custom responsive CSS and inline SVG illustrations

The experience respects reduced-motion preferences and has no analytics or third-party image requests.
