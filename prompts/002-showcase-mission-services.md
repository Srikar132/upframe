# 002: Card showcase, mission, services

## Goal

Move the three sections after the hero to the neubrutalist system, remove their stock photography, and prepare them for the custom artwork in `docs/image-prompts.md`.

## Skills read

`ui-ux-pro-max` results from prompt 001 (neubrutalism style, GSAP reveal, focus, reduced motion). Also read before coding: `vercel:react-best-practices`.

## Code inspected

`components/main/hero-showcase.tsx`, `hero-cards.tsx`, `hero-mission.tsx`, `our-services.tsx`, `app/globals.css`, `design/tokens.json`, `docs/image-prompts.md`, and screenshots of the current build.

## Decisions and assumptions

- The artwork does not exist yet. Each card has an optional `image`. Without it, the card shows a block color with a large icon. Adding the file path later is a one-line change.
- Icons come from `lucide-react`, matching these components.
- Mission copy moves to the studio voice.
- Anchors (`#services`) and links stay the same.
- No new dependencies, no new tokens unless a value is missing.

## Files

- Edit: `components/main/hero-showcase.tsx`, `hero-cards.tsx`, `hero-mission.tsx`, `our-services.tsx`, `app/globals.css` (header label also works outside `.section-header`), `design/DESIGN_SYSTEM.md` (migration status)

## Requirements and layout

**Card showcase** (cream, bordered bottom edge)
- Centered label and heading.
- Six cards, 3:4, outlined, hard shadow, each a different block color, with a bordered label strip at the bottom.
- Desktop (1024 px and up): the cards start as a tilted pile and spread into one row while the section is pinned.
- Below 1024 px: a static grid, 2 columns on mobile and 3 on tablet, with slight alternating tilt.
- The grid or row is the default markup, so it is correct without motion.

**Mission** (lilac block)
- One large outlined `rounded-xl` panel in card color with a large shadow.
- Left: the globe in an outlined circle (starburst placeholder until the art exists), rotating on scroll.
- Right: text and the lime "Let's talk" button.
- Mobile: stacked and centered. The pill shape is dropped.
- Copy: "We build websites, apps and the software around them. You talk to the people doing the work, from the first call to launch and after."

**Services** (cream)
- Section header with "Start a project".
- Bento grid as today: 1, 2, then 3 columns. Brand identity tall, websites and apps wide, data security full width.
- Each card is one link: outline, `nb-press`, number badge, title, description, arrow chip, and a bordered art area in its own block color.
- The nested button inside the card link is replaced by a decorative element.

## States

Hover, focus, and active on cards and buttons. Art missing: colored block with icon. No loading or error data states.

## Motion

Scroll reveals use the `motion` tokens, inside `gsap.matchMedia` for no reduced-motion preference. Animate wrappers, not `nb-press` elements. The pin and globe rotation are also disabled under reduced motion. No content starts hidden in the markup.

## Content needed from the user

Generated artwork, whenever ready.

## SEO and accessibility

Headings stay in order. Placeholder icons and starbursts are decorative. Generated art gets descriptive `alt` text. Targets at least 44 px.

## Third-party contracts

None. Unsplash is no longer used by these sections.

## Acceptance criteria

- No Unsplash URL remains in the four files.
- No `surface`, `gold`, gradient, or soft shadow classes remain in them.
- Correct in both themes at 360, 768, 1280, and 1536 px with no horizontal scroll.
- Under reduced motion all cards and text are visible and nothing pins.

## Checks

`npm run lint` (baseline: 5 existing errors in other files), `npx tsc --noEmit`, `npm run build`, browser screenshots in both themes.

## Manual test

1. `npm run dev`, open `http://localhost:3000`.
2. Scroll through the showcase on desktop; the pile spreads, then releases.
3. Check mission and services in both themes.
4. Tab through service cards; confirm the focus outline and that each is one stop.
5. Resize to mobile; confirm the grid and stacked mission.
6. Enable reduced motion and reload.
