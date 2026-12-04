# 003: Link preview and metadata

## Goal

Shared links show the neubrutalist design and the studio voice. No student wording remains in metadata, the preview image, or the manifest.

## Skills read

`ui-ux-pro-max` neubrutalism results from prompt 001. Bundled Next.js docs for `ImageResponse` and metadata files.

## Code inspected

`app/opengraph-image.tsx`, `app/layout.tsx`, `app/contactus/page.tsx`, `app/sitemap.ts`, `public/site.webmanifest`, and a search for student wording across `app`, `components`, and `public`.

## Decisions and assumptions

- The preview image is drawn in code and reads its colors from `design/tokens.json`.
- It uses the default `ImageResponse` font. Space Grotesk would need a TTF file added to the repo; not part of this task.
- Light design only.
- The about section keeps its wording until the work and about slice (004).

## Files

`app/opengraph-image.tsx`, `app/layout.tsx`, `app/contactus/page.tsx`, `public/site.webmanifest`, `AGENTS.md` (student wording list)

## Copy

| Place | Text |
|---|---|
| Home title | UPFRAME — Websites, apps and software |
| Description (home, Open Graph, Twitter, preview image) | Websites, apps and software for businesses. Built properly, launched fast, and looked after. |
| Contact title | Contact (renders as "Contact \| UPFRAME") |
| Contact description | Tell us about your project. We reply to every message within one business day. |
| Manifest description | Websites, apps and software for businesses. |
| Preview image | UF logo, "We design & build", "digital products", description, "Bhimavaram, India" |
| Keywords | replace "student developers" with "software development" |

The one-business-day reply promise is already on the contact page.

## Requirements and layout

Preview image, 1200 × 630: yellow background. Logo block and name at top left. Headline in a white card with a thick black border; "digital products" in a lilac slab with a hard shadow overlapping it. Description below. Location in a lime tag at the bottom. One coral starburst at the top right. Margins wide enough that nothing is cut off in cropped previews.

Metadata fixes found during inspection:

- The contact title currently repeats the brand ("Contact — UPFRAME | UPFRAME").
- The contact page inherits the home canonical URL; set it to `/contactus`.

Manifest `background_color` and `theme_color` become the cream background.

## States and motion

None.

## SEO and accessibility

Preview `alt`: "UPFRAME — websites, apps and software". Black text on yellow, white, lilac, and lime.

## Third-party contracts

None. Apps cache old previews, so already shared links may update late.

## Acceptance criteria

- No "student" or "B.Tech" text in metadata, the preview image, or the manifest.
- `/opengraph-image` returns a 1200 × 630 image matching the layout.
- `/contactus` has its own title and canonical URL.

## Checks

`npm run lint` (5 existing errors elsewhere), `npx tsc --noEmit`, `npm run build`, fetch of the image and page head tags.

## Manual test

1. `npm run dev`, open `http://localhost:3000/opengraph-image`.
2. View source on `/` and `/contactus`; check title, description, canonical.
3. After deploy, paste the link into a preview debugger or a private chat.
