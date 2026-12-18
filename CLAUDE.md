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

## Design system (StrategyByte)

Follow these rules for all UI. Define tokens once in `app/globals.css` (`@theme inline`) and use the Tailwind utilities (`bg-navy`, `text-cream`, `font-heading`, …) — never hard-code hex values or font names in components.

### Colour
| Token | Hex | Use |
|---|---|---|
| `navy` | `#091736` | Primary background (deep-navy look); headline text on light surfaces |
| `navy-800` | `#102449` | Raised surfaces / cards on navy |
| `navy-700` | `#1B3566` | Borders, dividers, hover surfaces on navy |
| `gold` | `#FFC605` | Primary CTA fill (always with `navy` text), key accents, focus ring on dark |
| `blue` | `#0061FF` | Secondary accent, links on white |
| `cream` | `#FFEFD7` | Light sections; primary text on navy |
| `slate` | `#B8C2D9` | Secondary/muted text on navy |

Contrast (WCAG, measured): cream/navy 15.7, gold/navy 11.2, slate/navy 9.9, blue/white 5.1 (AA). **Do not** set `blue` text on navy (3.5) or on gold (3.2); on cream (4.5) use it only for large text (≥24px, or ≥19px bold). Body text must stay ≥4.5:1 and large text ≥3:1.

### Typography
- Headings: **Bricolage Grotesque** → `font-heading` (from `--font-bricolage`), weights 600–800, tight tracking (`tracking-tight`), line-height ~1.05–1.15.
- Body / UI: **Mona Sans** → `font-sans` (from `--font-mona`), weights 400–600, body line-height 1.6.
- Both are loaded once in `app/layout.tsx` via `next/font/google`. Don't add other font families or set `font-family` on `body`.
- Scale: hero `text-5xl md:text-7xl`, section titles `text-3xl md:text-5xl`, card titles `text-xl`, body `text-base`/`text-lg`, never below `text-sm` for readable copy.

### Motion
- GSAP (`gsap` + `@gsap/react` `useGSAP`) only inside small `"use client"` components; keep pages/sections server components.
- Animate `transform` and `opacity` only, ~0.4–0.8s, ease `power2.out`/`power3.out`, stagger ≤0.1s. Hover/focus effects use CSS transitions, not GSAP.
- Always respect `prefers-reduced-motion` (skip the animation and leave content visible).

### Accessibility
- Every interactive element needs a visible `:focus-visible` ring (gold on navy surfaces, navy/blue on cream/white) — never `outline-none` without a replacement.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`, skip-to-content link, `aria-label`s on icon-only controls, external links with `rel="noopener noreferrer"`.
- Content must be fully visible and usable without JavaScript animation having run.
