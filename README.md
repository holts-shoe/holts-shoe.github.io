# holts-shoe.github.io

A small personal site built with Astro.

## Local development

This environment uses Docker for Node.js. Start the development server with:

```sh
./bin/dev
```

Then open <http://localhost:4321>. Astro refreshes the page when a source file changes.

If Node.js 24 is installed directly, use `npm install` followed by `npm run dev` instead.

## Editing

- Home page: `src/pages/index.astro`
- AI Anecdotes page: `src/pages/ai-anecdotes/index.astro`
- Timeline entries: `src/data/ai-anecdotes.ts`
- Writing guide: `ai-anecdotes/LLM_WRITING_GUIDELINES.md`

## Deployment

Pushing `main` runs `.github/workflows/deploy.yml`, which builds the Astro site and deploys it to GitHub Pages. In the repository settings, set Pages deployment to **GitHub Actions**.
