# UPFRAME Design System: Neubrutalism

How the site looks and behaves. **Values live in `design/tokens.json`**, the single source of truth. This file explains how to use them.

## Changing a token

1. Edit `design/tokens.json`.
2. Run `npm run tokens` to regenerate `app/tokens.css`.
3. Commit both files.

Never edit `app/tokens.css` by hand. Fonts are the exception: `next/font` needs them declared in `app/layout.tsx`, so change both places.

## Character

Bold, flat, and playful, still professional. Warm cream canvas, solid color blocks, thick black outlines, hard offset shadows, rounded corners, big type. No gradients, no blur, no soft shadows, no glass.

## Color

| Group | Classes | Use |
|---|---|---|
| Theme roles | `background`, `foreground`, `card`, `muted`, `muted-foreground`, `primary`, `accent`, `destructive`, `border`, `ring` | Change between light and dark |
| Blocks | `yellow`, `lilac`, `lime`, `orange`, `coral`, `paper`, `ink` | Same in both themes; always carry `text-ink` |

- Light is the default theme.
- `primary` (lilac) and every block color are **fills, never text colors** on cream.
- Use one dominant block color per section.
- Secondary text uses `text-muted-foreground`. Do not fade text with opacity.

## Type

Space Grotesk for headings and body.

| Element | Token |
|---|---|
| `h1` | `display` |
| `h2`, `h3`, `h4` | `h2`, `h3`, `h4` |
| `.p-xl`, `.p-base`, `.p-sm`, `.p-xs` | `body-lg`, `body`, `small`, `caption` |

Headings are sized globally; do not override sizes in new sections. Buttons are uppercase with wide tracking.

## Primitives

| Utility | Effect |
|---|---|
| `nb-border`, `nb-border-thin` | Outline in the `border` color |
| `nb-shadow-sm`, `-md`, `-lg` | Static hard shadow |
| `nb-press` | Interactive: lifts on hover, presses into the shadow, handles disabled and reduced motion |
| `nb-press-sm` | Shallower depth, combined with `nb-press` or small buttons |

Use these utilities instead of Tailwind `border-*` width or `shadow-*` classes, which `tailwind-merge` can confuse with custom names.

Radii: `rounded-sm` inside small items, `rounded-md` buttons and media, `rounded-lg` cards and bars, `rounded-xl` large feature blocks.

## Components

| Component | Notes |
|---|---|
| `CustomButton` | Main call to action. Lilac; `isFlowing` is lime with a text roll; pass `href` for links |
| `Button` | Utility and icon buttons |
| `Badge`, `Card` | Outlined |
| `Starburst` | Decorative sticker. At most two per screen |
| Project image | Outlined 16:9 project view in the work section (`our-works.tsx`) |
| `ArtBlock` | Color block holding custom artwork, with an icon until the image exists |
| `Navbar` | Floating outlined bar; below 1024 px opens a full-screen yellow menu |

## Layout

- Container: `w-full max-w-7xl mx-auto common-padding`.
- Spacing follows the 4 px scale.
- Compose with asymmetry and overlap: a slab over a card, a sticker on a corner. Keep reading order intact.
- Every page offsets content below the fixed navbar.

## Interaction and motion

- Hover and press come from `nb-press`.
- Focus is a thick `ring` outline from the global `:focus-visible` rule. Never remove it.
- Entrances: GSAP with `useGSAP()` inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, using the `motion` tokens, with `clearProps`.
- Do not put a GSAP transform on an `nb-press` element; animate a wrapper.
- Touch targets are at least 44 px.

## Imagery

Real project screenshots in framed cards. Custom artwork follows `docs/image-prompts.md`. No stock photography in new work. The hero art is calmer than the card art: fewer colors, no stickers.

## States

- Loading: outlined skeleton blocks.
- Empty: a short explanation and a way forward.
- Error: `text-destructive`, `role="alert"`, and a fallback contact route.
- Success: bold text with `role="status"`.

## Migration status

Done: tokens, primitives, navbar, menu, hero, card showcase, mission, services, work, about, link preview.
Pending: footer, intro, contact page, confetti, and removal of the `gold` and `surface` aliases, smoke images, and the liquid effect.
