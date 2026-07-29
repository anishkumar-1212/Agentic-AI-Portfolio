# Anish Kumar — Agentic AI Portfolio

A responsive, single-page portfolio for an early-career Agentic AI, RAG and automation developer. Built with React, TypeScript, Vite and CSS. The visual system is CSS-native, with no external stock imagery or exposed workflow credentials.

## Run locally

```bash
pnpm install
pnpm dev
```

## Build for production

```bash
pnpm build
pnpm preview
```

Deploy the repository to Vercel as a Vite project. The default build command is `pnpm build`, and the output directory is `dist`.

## Personalization

- Update profile links, email and the resume path in `src/data.ts`.
- Replace `public/Anish_Kumar_Resume.pdf` with the latest resume, keeping the same filename or updating the `resume` value.
- Add repository URLs and status changes in the `projects` array in `src/data.ts`.
- Replace the placeholder domain in `public/robots.txt` and `public/sitemap.xml` before launch.

The contact form validates the required fields and prepares a mailto handoff without requiring a backend or exposing credentials. Add a serverless endpoint later if form submissions need to be stored.
