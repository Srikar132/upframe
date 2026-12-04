# 001: Neubrutalism foundation (tokens, primitives, navbar, hero)

## Goal

Replace the current design system with a neubrutalist one, built from scratch, with `design/tokens.json` as the single source of token values. Apply it to the foundation, the navbar and menu, and the hero. This supersedes the "current design is locked" rule.

## Skills read

`ui-ux-pro-max`:

- `--design-system` search: the top match (pink "Brutalism", instant transitions, 0 px corners) does not fit the reference and is not used.
- `--domain style`, Neubrutalism: hard borders (2–4 px), hard offset shadows, flat saturated color, no gradients or blur, bold type. Used.
- `--domain typography`: Space Grotesk neubrutalism pairings. Used.
- `--domain ux`: visible 2 px or thicker focus indicator. Used.
- `--domain gsap`: small-offset scroll reveal, final state under reduced motion. Used.
- `--stack html-tailwind`: semantic colors declared in `@theme`. Used.

The palette is not a database match. It is derived from the user's reference image plus the existing violet and lime, and its contrast was calculated.

Also read before coding: `vercel:nextjs`, `vercel:react-best-practices`, and the bundled Next.js docs on CSS and fonts.

## Code inspected

`app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/main/hero.tsx` and the other sections, `components/shared/navbar.tsx`, `menu.tsx`, `confetti.tsx`, `liquid-card.tsx`, `components/ui/*`, `providers/*`, `components.json`, `package.json`.

## Decisions and assumptions

- Style reference: the user's "Neubrutalism" image. Style only; the layout and artwork are our own.
- Corners are rounded, as in the reference, not square.
- Background is warm cream. Yellow is used as a block color, mainly the hero.
- Light becomes the default theme. Dark stays.
- One font family, Space Grotesk (400–700). Manrope is removed. Indie Flower and Tomorrow stay loaded until the sections that use them are restyled. (The reference lettering is wider, closer to Lexend; swap is one token if preferred.)
- Hero copy moves to the studio voice.
- Old names (`gold`, `surface`, `navbar-bg`) stay as aliases until every section is migrated.
- The generated CSS is committed, so the build needs no extra step.
- No new dependencies.

## tokens.json (draft)

```json
{
  "color": {
    "light": {
      "background": "#FBF3E2",
      "foreground": "#0A0A0A",
      "card": "#FFFFFF",
      "card-foreground": "#0A0A0A",
      "popover": "#FFFFFF",
      "popover-foreground": "#0A0A0A",
      "primary": "#C4A1FF",
      "primary-foreground": "#0A0A0A",
      "secondary": "#FFFFFF",
      "secondary-foreground": "#0A0A0A",
      "muted": "#F3E8CF",
      "muted-foreground": "#4D473A",
      "accent": "#D4F242",
      "accent-foreground": "#0A0A0A",
      "destructive": "#B3261E",
      "destructive-foreground": "#FFFFFF",
      "border": "#0A0A0A",
      "input": "#0A0A0A",
      "ring": "#0A0A0A",
      "shadow": "#0A0A0A"
    },
    "dark": {
      "background": "#141217",
      "foreground": "#FBF3E2",
      "card": "#211E29",
      "card-foreground": "#FBF3E2",
      "popover": "#211E29",
      "popover-foreground": "#FBF3E2",
      "primary": "#C4A1FF",
      "primary-foreground": "#0A0A0A",
      "secondary": "#211E29",
      "secondary-foreground": "#FBF3E2",
      "muted": "#2C2836",
      "muted-foreground": "#C3BCAD",
      "accent": "#D4F242",
      "accent-foreground": "#0A0A0A",
      "destructive": "#FF8A75",
      "destructive-foreground": "#0A0A0A",
      "border": "#FBF3E2",
      "input": "#FBF3E2",
      "ring": "#FBF3E2",
      "shadow": "#FBF3E2"
    },
    "block": {
      "yellow": "#FAE00C",
      "lilac": "#C4A1FF",
      "lime": "#D4F242",
      "orange": "#F2A60C",
      "coral": "#FF6B4A",
      "paper": "#FFFFFF",
      "ink": "#0A0A0A"
    }
  },
  "font": { "heading": "Space Grotesk", "body": "Space Grotesk" },
  "text": {
    "display": { "size": "clamp(3rem, 9vw, 7.5rem)", "line": "0.95", "weight": 700 },
    "h2": { "size": "clamp(2rem, 4.5vw, 3.5rem)", "line": "1.05", "weight": 700 },
    "h3": { "size": "clamp(1.5rem, 2.5vw, 2rem)", "line": "1.15", "weight": 700 },
    "body-lg": { "size": "1.25rem", "line": "1.6", "weight": 500 },
    "body": { "size": "1rem", "line": "1.6", "weight": 400 },
    "label": { "size": "0.875rem", "line": "1.3", "weight": 700 }
  },
  "space": { "1": "4px", "2": "8px", "3": "12px", "4": "16px", "6": "24px", "8": "32px", "12": "48px", "16": "64px", "24": "96px" },
  "radius": { "sm": "8px", "md": "14px", "lg": "24px", "xl": "40px", "full": "9999px" },
  "border": { "thin": "2px", "base": "3px" },
  "shadow": { "sm": "2px 2px 0", "md": "4px 4px 0", "lg": "8px 8px 0" },
  "motion": {
    "press": "100ms",
    "hover": "180ms",
    "reveal": "400ms",
    "ease": "cubic-bezier(0.2, 0.8, 0.2, 1)",
    "revealOffset": "16px",
    "stagger": "60ms"
  }
}
```

Block colors are the same in both themes and always carry `ink` text.

Calculated contrast (text on background): ink on cream 17.9, yellow 14.8, lilac 9.3, lime 15.6, orange 9.7, coral 7.0; muted on cream 8.4; cream on night 16.9; dark muted on night 9.9; error 5.9 or higher. All pass 4.5:1. Primary lilac is a fill color, never text on cream.

## Files

- New: `design/tokens.json`, `scripts/build-tokens.mjs`, `app/tokens.css` (generated), `components/shared/starburst.tsx`
- Rewrite: `app/globals.css`, `design/DESIGN_SYSTEM.md`, `components/main/hero.tsx`
- Edit: `app/layout.tsx`, `package.json` (`tokens` script), `AGENTS.md` (sections 4, 9, 11), `components/ui/custom-button.tsx`, `button.tsx`, `badge.tsx`, `card.tsx`, `components/shared/navbar.tsx`, `menu.tsx`, `theme-toggle.tsx`

## Requirements

- `scripts/build-tokens.mjs` reads `tokens.json` and writes `app/tokens.css` with theme variables and the Tailwind `@theme inline` mapping. `npm run tokens` runs it.
- No color, radius, border, shadow, or motion value is typed by hand in `globals.css` or in the files this prompt touches.
- `DESIGN_SYSTEM.md` explains usage and points to `tokens.json` for values. `AGENTS.md` names `tokens.json` as the source of truth.
- Buttons: 3 px border, hard shadow. Hover lifts 2 px and grows the shadow. Press moves into the shadow. Done in CSS, replacing the GSAP fill effect. `CustomButton` keeps its props (`href`, `isFlowing`, `className`).
- Focus: 3 px solid `ring` outline with 3 px offset.
- Disabled: reduced opacity, no shadow, no movement.
- Starburst: inline SVG, token fill, `aria-hidden`, at most two per screen.

## Layout

**Navbar.** Floating bar with card fill, 3 px border, medium shadow, large radius. Logo block left, links center, theme toggle and "Start a project" right. Below 1024 px: logo, toggle, menu button. The open menu is a full-screen yellow panel with large links in bordered rows.

**Hero, desktop (1024 px and up).** Full-height yellow block with a 3 px bottom border. Left, about 7 of 12 columns: a white bordered card holding the headline "We design & build", overlapped at its lower edge by a lilac bordered slab reading "digital products". Below: supporting line, primary button "Start a project", secondary button "See our work". Right, about 5 columns: a framed card with a real screenshot from `public/works/`, captioned with its domain, with a coral starburst on its corner. An orange starburst sits at the lower left of the headline card.

Copy: "Websites, apps and software for businesses. Built properly, launched fast, and looked after."

**Hero, mobile.** Single column: headline card, slab, line, full-width stacked buttons, framed screenshot. Starbursts shrink. No horizontal scroll.

**Dark.** Hero background becomes `background`; cards use `card`; the lilac slab and starbursts keep their block colors.

## States

The hero and navbar have no loading, empty, or error data states. Cover hover, focus, active, disabled, and menu open and closed. The contact form is restyled in a later prompt.

## Motion

Hero pieces enter once: 16 px rise with fade, 400 ms, 60 ms stagger, with `useGSAP`. Under reduced motion everything renders in its final state. No new scroll pinning.

## Content needed from the user

None for this slice. Please confirm which screenshot to feature; default is Nala Armoire.

## SEO and accessibility

One `h1` containing the full headline. Real links for both actions. Alt text on the screenshot. Touch targets at least 44 px. Screenshot is the priority image with accurate `sizes`. Metadata wording is a later slice.

## Third-party contracts

None.

## Acceptance criteria

- Changing a value in `tokens.json` and running `npm run tokens` changes the site.
- Navbar, menu, buttons, and hero match the layout above in both themes at 360, 768, 1280, and 1536 px.
- Keyboard focus is visible everywhere in the touched components.
- Other sections still render and stay readable.

## Known limitation

Until later slices land, sections other than the hero pick up the new colors but keep their old shapes, so the page will look mixed.

## Later slices (separate prompts)

2. Card showcase, mission, services
3. Work and about
4. Footer, intro loader, contact page, confetti colors
5. Removal of old aliases, smoke images, liquid effect; copy and metadata update

## Checks

Baseline before this work: `npx tsc --noEmit` passes. `npm run lint` fails with 7 existing errors, including ones in `custom-button.tsx` and `SmoothScrollProvider.tsx`. This slice removes those in files it touches and adds none.

Run `npm run tokens`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run dev`.

## Manual test

1. `npm run dev`, open `http://localhost:3000`.
2. Check navbar and hero in light, then toggle to dark.
3. Resize to 360, 768, 1280, 1536 px; look for horizontal scroll.
4. Tab through navbar and hero; confirm the focus outline.
5. Open and close the mobile menu.
6. Turn on reduced motion in the OS and reload; the hero must appear without animation.
7. Scroll the rest of the home page and open `/contactus`; confirm both are readable.
8. Change `block.yellow` in `tokens.json`, run `npm run tokens`, confirm the hero changes, then revert.
