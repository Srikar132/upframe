# UPFRAME Design System

Source of truth for look and feel. Token values live in `app/globals.css`; if this file and the CSS disagree, the CSS wins and this file gets fixed.

## Character

Modern, calm, and clean, with expressive motion. Large heavy headlines, generous whitespace, soft charcoal and warm grey surfaces, violet as the main accent, lime as the highlight. Dark is the default theme. Reviewers rejected a louder multi-color design, so keep color restrained.

## Color

Use the Tailwind class, never the raw value.

- `background`, `foreground`, `card`, `muted`, `muted-foreground`, `border`: surfaces and text.
- `primary` (violet): primary buttons, key headline words, label dots, focus rings, hover accents.
- `gold` (lime): sparingly, for the highlight call to action. Not a text color on light backgrounds.
- `surface`: the mission pill.
- An inverted block (`bg-foreground text-background`, as in About) at most once per page.

## Typography

| Variable | Font | Use |
|---|---|---|
| `--font-heading` | Space Grotesk | headings |
| `--font-sans` | Manrope | body |
| `--font-cursive` | Indie Flower | rare handwritten accent |
| `--font-tomorrow` | Tomorrow | rare display accent |

- Section heading: `font-black leading-[1.05] tracking-tight text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem]`.
- Body scale: `.p-xl`, `.p-base`, `.p-sm`, `.p-xs`.

## Layout and shape

- Container: `w-full max-w-7xl mx-auto common-padding`.
- Section header: `.section-header` with `.header-label`, heading, and a `CustomButton`.
- Pills `rounded-full`; large cards `rounded-[2rem]`; work images `rounded-[1.75rem]`.
- Edges are `ring-1 ring-border`. Shadows only for the navbar, feature blocks, and hover.

## Work section

Three projects in one row from 1024 px, one column below. Images are 16:9: real homepage screenshots fill, logos are contained.

## Components

`CustomButton` (main call to action; `isFlowing` is the lime variant), `Button`, `Badge`, `Card`, `LiquidCard`, `ThemeToggle`, `Navbar`, `Menu`, `Footer`.

## Motion

- Scroll reveal: `y: 60` to `0` with `autoAlpha`, 1 s, `expo.out`, stagger 0.12–0.14, once.
- Hover 300–500 ms. Smooth scroll through Lenis.
- Use `useGSAP()`. New motion must respect `prefers-reduced-motion`.

## States

Error: `text-destructive` with `role="alert"` and a fallback contact route. Success: `role="status"`.
