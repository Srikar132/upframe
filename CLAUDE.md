# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # dev server on port 3000
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint (flat config, eslint.config.mjs)
```

No test suite is configured.

## Architecture

Single-page marketing site for UPFRAME, built with Next.js 16.2.2 App Router, React 19, Tailwind CSS v4, and TypeScript. Path alias `@/*` → project root (see `tsconfig.json`).

### Directory layout

```
app/
  layout.tsx          # root layout — fonts, ThemeProvider + SmoothScrollProvider wrappers, metadata, favicons
  page.tsx            # homepage — server component; composes sections in order
  loading.tsx         # Next.js loading UI — renders the Intro animation during suspense
  globals.css         # Tailwind v4 theme tokens (OKLCH) + global element/component styles
components/
  main/               # page sections (hero, hero-showcase, hero-mission, our-services, our-works, about, …)
  shared/             # layout/reusable pieces (navbar, footer, intro, liquid-card, menu, hover-text, rolling-text, theme-toggle)
  ui/                 # shadcn primitives (button, card, badge, custom-button)
providers/
  SmoothScrollProvider.tsx   # Lenis + GSAP integration, exposes useLenis() context
  ThemeProvider.tsx          # thin wrapper over next-themes
lib/
  utils.ts            # cn() helper (clsx + tailwind-merge)
```

`app/page.tsx` only mounts a subset of the section components — several (`how-we-approach`, `say-okay`) exist but are commented out in the page. Check `page.tsx` for what actually renders before assuming a section is live.

### Intro / loading flow

`app/loading.tsx` (Next.js's built-in loading UI) renders `<Intro>` while `app/page.tsx` is suspended. `page.tsx` is an `async` server component but does **not** artificially delay — the intro shows only during genuine suspense (initial compile/data). The `<Intro>` animation runs on mount with no external state; Next.js controls when `loading.tsx` mounts and dismisses.

### Animation stack

- **GSAP** (`gsap`, `@gsap/react`) — all motion. Use `useGSAP()` (not raw `useEffect`) so cleanup is handled automatically. Register plugins at module scope before the component (e.g. `gsap.registerPlugin(ScrollTrigger)`).
- **Lenis** — smooth scrolling, driven by the GSAP ticker inside `SmoothScrollProvider` (`gsap.ticker.add`, `lagSmoothing(0)`, Lenis→`ScrollTrigger.update()`). Access the instance in client components via `useLenis()` — it is `null` on first render until the effect runs, so guard for null.
- `ScrollTrigger` and `DrawSVGPlugin` are used in existing components.

### Theming

- **`next-themes`** drives light/dark. Configured in `layout.tsx`: `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`, `storageKey="theme"`. **Dark is the default.**
- Dark styles resolve via the class strategy: `@custom-variant dark (&:where(.dark, .dark *))` in `globals.css`, with token overrides under `html.dark`. Use Tailwind's `dark:` variant for theme-specific styling.
- `components/shared/theme-toggle.tsx` flips the theme. `<html suppressHydrationWarning>` is set because the theme class is applied client-side.

### Styling

Tailwind v4 — config lives entirely in `app/globals.css` under `@theme inline { … }` and `:root`/`html.dark`. There is **no** `tailwind.config.js`. It imports `tw-animate-css` and `shadcn/tailwind.css`.

**Color tokens are OKLCH ("Midnight Champagne" palette), not the values in `.claude/rules/style-guide.md`.** The style guide's color table (lime primary, `#7C5DFA`, `#ffffff` bg) is stale — trust `globals.css`:
- `--primary` → refined violet (`oklch(0.54 0.18 285)` light / `0.62 0.17 285` dark) — buttons, dots, ring
- `--background` → soft warm grey (light) / deep charcoal (dark); `--foreground` → soft near-black / off-white
- Custom tokens beyond shadcn's: `--gold` / `--gold-muted` / `--gold-dim`, `--surface` / `--surface-raised`, and an extended radius scale (`--radius-sm`…`--radius-4xl`)

**Reusable utility classes in `globals.css`:** `.common-padding` (`px-4 sm:px-6 lg:px-8`), `.section-header` + `.header-label` (dot-and-line section heading), `.p-xl`/`.p-base`/`.p-sm`/`.p-xs` (body text scale), `.liquid-card-*` (consumed by `LiquidCard`), `.scrollbar-hide`. Global element styles auto-apply: `section` gets `py-8 md:py-12 lg:py-16`, `h1–h6` get `font-heading`, and `h1–h4` have preset responsive sizes.

**Fonts** (loaded in `layout.tsx`, set as CSS vars on `<html>`):
- `--font-heading` → Space Grotesk (`h1–h6`)
- `--font-sans` → Manrope (body default)
- `--font-cursive` → Indie Flower (`.font-cursive`)
- `--font-tomorrow` → Tomorrow

Note: the font `const` names in `layout.tsx` (`barlowCondensed`, `inter`, `dancingScript`) are misleading leftovers — the actual loaded fonts are Space Grotesk, Manrope, Indie Flower. Trust the `variable`, not the variable name.

**shadcn** — style `radix-lyra`, registered under `radix-ui` (single package, not `@radix-ui/*`). Icons: both `@phosphor-icons/react` and `lucide-react` are available. Add components with `npx shadcn add <component>`.

### Images

`next.config.ts` whitelists remote `next/image` hosts: `res.cloudinary.com` and `images.unsplash.com`. New remote image sources must be added to `images.remotePatterns` there.

### Client vs server components

`app/page.tsx` is a server component. Everything under `providers/` and any component using hooks, GSAP, Lenis, next-themes, or browser APIs must be `"use client"`. Sections under `components/main/` are all client components.
