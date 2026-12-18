# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # next dev (http://localhost:3000)
npm run build    # next build
npm run start    # next start (after build)
npm run lint     # eslint (flat config, no path args needed)
npx tsc --noEmit # type-check; there is no dedicated script
```

There is no test runner configured.

## Read the bundled Next.js docs first

`AGENTS.md` warns that this is a newer Next.js (16.x) with breaking changes vs. what you may know, and that React is 19.3. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (subfolders: `app/`, `architecture/`, `pages/`, `messages/`, plus `index.md`/`llms.txt`). Heed deprecation notices.

`AGENTS.md` is auto-written and restored by `next dev` (including a block about `experimental.agentFeedback`); don't hand-edit those blocks, and commit it along with your changes rather than reverting it.

## Architecture

A small single-page marketing/landing site on the Next.js **App Router** (`app/` only — no `pages/`, no `src/`). It is still the `create-next-app` scaffold: `app/page.tsx` is the default starter page and `app/layout.tsx` still has the "Create Next App" metadata.

- `app/layout.tsx` — root layout; loads Geist / Geist Mono via `next/font/google` and exposes them as `--font-geist-sans` / `--font-geist-mono` CSS variables on `<html>`. Uses the globally generated `LayoutProps<"/">` type (no import needed).
- `app/globals.css` — Tailwind v4 (`@import "tailwindcss"`, CSS-first config via `@theme inline`, no `tailwind.config`). Light/dark colours are CSS variables switched by `prefers-color-scheme`, mapped to `bg-background` / `text-foreground` utilities. Note `body` sets `font-family: Arial` here, which overrides the Geist `--font-sans` theme token on the body.
- `next.config.ts` — non-default settings to be aware of:
  - `cacheComponents: true` and `partialPrefetching: true` — Cache Components / PPR-style rendering, which changes how dynamic data access and caching behave in the App Router. Check the bundled docs before using request APIs, `fetch`, or `use cache`.
  - `turbopack.rules` routes `*.css` through `@tailwindcss/turbopack`, so Tailwind is wired in through Turbopack loaders rather than PostCSS (there is no `postcss.config`).
  - `experimental.agentFeedback: true`.
- `tsconfig.json` — `strict`; path alias `@/*` → project root (e.g. `@/app/...`, not `src/`).
- `eslint.config.mjs` — flat config extending `eslint-config-next` `core-web-vitals` + `typescript`; ignores `.next/`, `out/`, `build/`, `next-env.d.ts`.
