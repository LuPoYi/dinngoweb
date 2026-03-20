# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Dinngo Labs corporate website — a static marketing site built with Next.js (App Router) and Tailwind CSS v4. Single-page landing with sections: Hero, Products, About, Mission, plus a `/careers` page.

## Commands

- **Dev server:** `npm run dev` (port 3000)
- **Build:** `npm run build`
- **Lint:** `npm run lint` (ESLint with next/core-web-vitals + next/typescript configs)

No test framework is configured.

## Architecture

- **Next.js 16** with App Router (`src/app/`), React 19, TypeScript strict mode
- **Tailwind CSS v4** via `@tailwindcss/postcss` — uses `@theme inline` and CSS custom properties in `globals.css`, not a `tailwind.config` file
- **Font:** Geist Mono only (`--font-geist-mono`), applied globally as both `--font-sans` and `--font-mono`
- **Path alias:** `@/*` maps to `./src/*`

## Theming

Dark/light mode uses a `html.dark` class toggle with CSS custom properties (not Tailwind's built-in `dark:` variant). Theme is persisted in `localStorage("theme")` and hydrated via an inline `<script>` in `layout.tsx` to prevent flash. The `ThemeToggle` component manages runtime switching.

Key design tokens in `globals.css`: `--accent` (#D4500A light / #FF8C21 dark), `--background`, `--foreground`, `--card-bg`, `--surface`, `--muted`, `--border`, `--dim`.

## Page Structure

`layout.tsx` renders `<Nav>` and `<Footer>` around all pages. The home page (`page.tsx`) composes `<Hero>`, `<Products>`, `<About>`, `<Mission>`. All components are in `src/components/`.

## Security Headers

`next.config.ts` defines security headers (CSP, HSTS, X-Frame-Options, etc.) applied to all routes. When adding external scripts or fonts, update the CSP accordingly.
