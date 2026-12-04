# 004: Work and about

## Goal

Move the work and about sections to the neubrutalist system, remove the last student wording and the last stock photo on these sections, and give the contact page its own link preview text.

## Skills read

`ui-ux-pro-max` results from prompt 001 (neubrutalism style, portfolio grid pattern, GSAP reveal, focus, reduced motion). Also read before coding: `vercel:react-best-practices`, bundled Next.js metadata docs.

## Code inspected

`components/main/our-works.tsx`, `about.tsx`, `components/shared/art-block.tsx`, `components/ui/badge.tsx`, `app/contactus/page.tsx`, `app/layout.tsx`, `public/`.

## Decisions and assumptions

- Project screenshots, names, descriptions, tags, and links stay exactly as they are.
- No team photo exists yet. About shows an `ArtBlock` placeholder. It accepts `/about/team.jpg` (real photo, preferred) or `/about/workspace.png` later.
- The scroll parallax on work images is removed; flat cards with hover press fit the style.
- The inverted dark About block becomes a coral block.
- No new dependencies or tokens.

## Files

`components/main/our-works.tsx`, `components/main/about.tsx`, `app/contactus/page.tsx`, `design/DESIGN_SYSTEM.md` (migration status), `AGENTS.md` (remove the student wording list)

## Copy for About

- Label: About us
- Heading: A small studio, close to your project
- Paragraph 1: UPFRAME builds websites, apps and tools for businesses from Bhimavaram. We care about work that goes live and gets used every day.
- Paragraph 2: We keep the team small on purpose. You talk to the people writing the code and designing the screens, with no account managers and no hand-offs.
- Button: Contact us

## Requirements and layout

**Work** (cream). Revised after review: the user rejected the first card design and chose browser windows.
- Section header with "Start a project".
- Each project: an outlined 16:9 image, then tags, title, description, and a "Visit site" button. The browser-window bar was removed after review.
- Revised again after review: all projects equal, in a single row from 1024 px and one column below.
- Real page screenshots fill the frame. Logo images sit contained on a block color.
- The button is the accessible link; the image is a pointer shortcut.

**About** (coral block, bordered top and bottom)
- Desktop: two columns. Left, a framed 4:5 art block with an orange starburst. Right, a card holding label, heading, text, and button.
- Mobile: text card first, art second.

**Contact metadata**
- Open Graph and Twitter title and description specific to the contact page, keeping the shared preview image, site name, and URL `/contactus`.

## States

Hover, focus, and active on project cards and buttons. About art missing: colored block with icon.

## Motion

Scroll reveal on project cards using the `motion` tokens, under no reduced-motion preference only, animating the wrapper.

## Content needed from the user

A real team photo, when available.

## SEO and accessibility

One link per project, external with `rel="noopener noreferrer"`. Descriptive alt text. Heading order kept. Targets at least 44 px.

## Third-party contracts

None.

## Acceptance criteria

- No "student" or "B.Tech" text in `app`, `components`, or `public`.
- No Unsplash URL in these two sections.
- Correct in both themes at 360, 768, 1024, 1280, and 1536 px with no horizontal scroll.
- `/contactus` serves its own Open Graph description and still has a preview image.

## Checks

`npm run lint` (5 existing errors in other files), `npx tsc --noEmit`, `npm run build`, browser screenshots, page head tags.

## Manual test

1. `npm run dev`, open `http://localhost:3000/#portfolio`.
2. Hover and open each project; it opens the live site in a new tab.
3. Check About in both themes and on mobile.
4. View source on `/contactus`.

## Later

005: footer, intro loader, contact page, confetti. 006: remove old aliases, smoke images, liquid effect, and fix the remaining lint errors.
