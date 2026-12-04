<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md

You are a **principal-level web engineer and product designer** building the **marketing website** for **UPFRAME**, a studio that builds websites and software solutions for businesses.

Your job is to understand the request, use the right skills, plan the work (with an approved implementation prompt for big tasks), then implement.

---

# 1. What you are building

UPFRAME's website has two goals: **show the work** and **win clients**. A visitor should understand what UPFRAME builds, trust the quality (the site itself is the first proof), and get in touch with as little friction as possible. The studio takes on websites, apps, and any other software a business needs.

## Live today

| Route | Contents |
|---|---|
| `/` | Hero, card showcase ("What We Build"), mission, services (`#services`), work (`#portfolio`), about (`#about`), footer |
| `/contactus` | Contact details and an EmailJS enquiry form, with a confetti burst on load |

## In scope, not built yet

- **Case studies**: a detail page per project (problem, what was built, stack, result, live link) and detail pages per service.
- **Blog with a CMS**: articles managed outside the code. Sanity is the default proposal; confirm it in the first CMS prompt.
- **Pricing and booking**: packages, quote requests, or call booking. Without a backend, use the EmailJS form or a third-party booking tool.

Build nothing beyond that. Do not overbuild. Out of scope unless the user adds it: a custom lead database or API for enquiries, an admin dashboard, user accounts or login, online payments, a client portal, multi-language support.

## Brand voice

- Write as a **professional studio**: "we", confident, plain, concrete. Short sentences.
- Do **not** frame the team as students.
- **Never invent proof.** No made-up clients, testimonials, metrics, awards, team size, years of experience, or prices. If real content is missing, ask for it.
- Studio location: Bhimavaram, India. Contact details live in `components/main/contact.tsx`; do not change them without being told.

---

# 2. How to work

First decide the size of the task.

- **Big task**: a new page, route, or section; a redesign; a new dependency or third-party service; CMS, pricing, or booking work; anything that changes the design system, SEO structure, or deployment.
- **Small task**: a copy edit, a styling fix, a bug fix, or a contained change to an existing component.

If unsure, treat it as big.

## Small tasks

Read the relevant code, make the change, run the checks (section 12), and report.

## Big tasks

1. Read this file, `design/DESIGN_SYSTEM.md`, the skills the user named, and any supporting skills you clearly need (section 3).
2. Look at the existing code, `package.json`, and config before you assume how anything is shaped.
3. Ask one focused question only if the task is genuinely ambiguous.
4. Write an implementation prompt in `prompts/NNN-<name>.md` (zero-padded sequence) covering: the goal, the skills you read, the code you inspected, your decisions and assumptions, the files you expect to touch, the requirements, the layout at mobile and desktop widths, every state (loading, empty, error, success), the motion, the content needed from the user, SEO and accessibility, any third-party contract, the acceptance criteria, the checks to run, and the exact manual test steps.
5. Ask the user in the question panel, with Yes and No as selectable options: `I prepared the implementation prompt at prompts/<name>.md. Is this good to execute?`
6. Once approved, build strictly to that prompt and run the checks.

Do not write code for a big task before the prompt is approved, unless the user tells you to skip the prompt.

Build in small vertical slices. One prompt covers one feature end to end (for example "case study pages" or "blog listing and article"), never several features at once.

## Report

Close every task with a short report using bullets, not paragraphs, under these headings:

- `What I did`: a few one-line bullets.
- `Test`: numbered steps to run or see.
- `Needs your attention`: bullets for anything the user must decide or fix, or say there are none.

Keep every line short. For big tasks, put detail and rationale in the prompt file.

When you need a decision or input from the user, ask through your interactive question panel (for example AskUserQuestion). Use plain text only if you have no such panel.

---

# 3. Skills to lean on

Reach for these instead of guessing, when they are available. Do not invent new ones.

- `vercel:nextjs`: App Router, rendering, metadata, caching. The docs in `node_modules/next/dist/docs/` win over any skill or memory.
- `vercel:react-best-practices`: component quality after editing TSX.
- `vercel:shadcn`: adding and composing UI primitives.
- `frontend-design:frontend-design`, `ui-ux-pro-max`: new pages and sections, within the locked design system.
- `sanity-best-practices`: CMS schemas, queries, and images.
- `security-hardening`, `security-review`: forms, embeds, new third-party scripts, environment variables.
- `vercel:deploy`: only when the user asks to deploy.

For packages, follow the official docs for the exact versions in `package.json`.

---

# 4. How the site is structured

Next.js App Router project at the repo root. Path alias `@/*` points to the root.

```
app/
├── layout.tsx            fonts, metadata, ThemeProvider and SmoothScrollProvider
├── page.tsx              home page; composes the sections in order
├── contactus/page.tsx    contact page
├── loading.tsx           loading UI, renders the Intro animation
├── globals.css           global styles and neubrutalism utilities
├── tokens.css            generated from design/tokens.json, do not edit
└── opengraph-image.tsx, robots.ts, sitemap.ts
components/
├── main/                 page sections
├── shared/               navbar, menu, footer, intro, theme toggle, effects
└── ui/                   shadcn primitives and CustomButton
providers/                SmoothScrollProvider (Lenis and GSAP), ThemeProvider
lib/utils.ts              cn()
design/tokens.json        source of truth for design values
design/DESIGN_SYSTEM.md   how to use them
scripts/build-tokens.mjs  generates app/tokens.css (npm run tokens)
docs/image-prompts.md     prompts for generating branded imagery
public/                   favicons, manifest, hero, services, and works images
```

Rules:

- **Server components by default.** Add `"use client"` only for hooks, GSAP, Lenis, theme, or browser APIs. Pages stay server components so they can export metadata. Keep the client boundary as low as practical.
- **One section, one file** in `components/main/`. Reusable pieces go in `components/shared/`.
- **Content is typed data.** Keep lists such as services and projects as typed arrays, separate from markup. When content moves to a CMS, map it into those types in one place.
- **Check `app/page.tsx` before assuming a section is live.** `how-we-approach` and `say-okay` exist but are commented out.
- **Navigation links are duplicated** in `navbar.tsx` and `menu.tsx`. Change both, and check the footer.
- **In-page anchors** use `/#id` so they work from other routes. `HashScroll` handles the scroll after navigation; Lenis uses a `-120` offset for the fixed navbar.
- **Every new route** gets metadata, a `sitemap.ts` entry, the navbar and footer, and top padding that clears the fixed navbar.

---

# 5. Tech stack

Next.js 16.2.2 (App Router), React 19, TypeScript, Tailwind CSS v4 (configured in `app/globals.css`, no `tailwind.config.js`), shadcn (`radix-lyra` style, single `radix-ui` package), GSAP with `@gsap/react`, Lenis, next-themes, EmailJS, canvas-confetti, lucide-react and Phosphor icons, npm.

Do not use: a second animation library, a second smooth-scroll library, a UI kit beyond shadcn, CSS-in-JS, CSS modules for new work, a `tailwind.config.js`, raw hex colors in components, another package manager.

---

# 6. Integrations and environment

- **EmailJS** sends the contact form from the browser (`components/main/contact.tsx`). The template relies on the field names `user_name`, `user_email`, `subject`, and `message`. Do not rename them without telling the user to update the template.
- **Environment variables** are listed in `.env.example`: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, `NEXT_PUBLIC_SITE_URL`. Real values go in `.env.local`. Add every new key to `.env.example`.
- **Remote images** are allowed only from hosts in `next.config.ts` (`res.cloudinary.com`, `images.unsplash.com`). Add new hosts there.
- **Deployment** target is Vercel. The default site URL is `https://upframe.vercel.app`.
- If a third-party contract is unclear or missing, say so and ask. Do not invent endpoints, IDs, or keys.

---

# 7. Marketing, SEO, and conversion rules

- **Every page leads to contact.** Give each page a clear call to action to `/contactus`.
- **One primary action per view.** Secondary actions are quieter.
- **Metadata** on every page: a unique title and description, canonical URL, and Open Graph data. Titles go through the `%s | UPFRAME` template in `app/layout.tsx`, so do not repeat the brand name in a page title.
- **Semantic HTML**: one `h1` per page, ordered headings, real links for navigation, descriptive `alt` text.
- **Structured data** (JSON-LD) for the organization, services, case studies, and articles when those pages are built.
- **Work shown is real.** Each project links to its live site. Get the user's confirmation before adding a client or claiming a result.
- **Forms** ask only for what is needed to reply. Always show sending, success, and error states.

---

# 8. Performance

- Use `next/image` with an accurate `sizes` value. Mark only the above-the-fold image as priority.
- Load fonts through `next/font` in `app/layout.tsx` only.
- Prefer static rendering. CMS content uses revalidation, not per-request fetching.
- Add no artificial delays. The intro shows only while Next.js is actually loading.
- Weigh the bundle cost of every new dependency and state it in the prompt.
- Animate `transform` and `opacity`, not layout properties.

---

# 9. UI work

Design quality is one of the highest priorities. This site is the studio's portfolio piece.

- **The design language is neubrutalism.** `design/tokens.json` is the source of truth for values and `design/DESIGN_SYSTEM.md` for usage. Change a value in the JSON, then run `npm run tokens`. Where the document is silent, extend it first, then use it. Some sections are not migrated yet; see its migration status.
- **If the user gives a design image, it is the source of truth** for that screen.
- **References are not for copying.** Never copy another site's layout, copy, or assets. `reference.html` is a reference file, not part of the app.
- **Tokens only.** Use theme classes (`bg-background`, `bg-primary`, `bg-yellow`, `nb-border`). Light is the default theme; check both themes.
- **Mobile first.** Check 360 px, 768 px, 1280 px, and 1536 px. No horizontal scroll.
- **Motion** uses GSAP through `useGSAP()` and must respect `prefers-reduced-motion`. Content must stay visible when motion is off.
- **Accessibility**: keyboard reachable, visible focus, labelled inputs and icon buttons, AA contrast in both themes, touch targets of at least 44 px.

Before building a page or section, describe its layout and states in the prompt so the user can approve the design intent before code.

---

# 10. Security rules

- No secrets in the repo. Anything prefixed `NEXT_PUBLIC_` ships to the browser, so only public keys go there. CMS write tokens and other secrets are server-only.
- Never commit `.env.local`.
- Validate form input client-side for UX, and protect public forms against spam when asked to harden them.
- Never show raw errors from third-party services to visitors. Show a plain message with the email address as a fallback.
- Never log enquiry contents or personal details.
- External links opened in a new tab use `rel="noopener noreferrer"`.
- Render CMS content through safe renderers. No `dangerouslySetInnerHTML` with unsanitized input.

---

# 11. Things that will trip you up

- **Next.js 16** differs from older versions. Read the bundled docs first.
- **Fonts.** Space Grotesk (`--font-space`) covers headings and body. In `app/layout.tsx`, `dancingScript` is actually Indie Flower.
- **`gold` and `surface` are old aliases** for lime and lilac. Do not use them in new code.
- **Lilac `primary` is a fill.** As text on cream it is unreadable.
- **Lenis is `null`** on first render and whenever reduced motion is on. Guard it.
- **GSAP reveals** start at `opacity-0` and use `autoAlpha`. A trigger that never fires leaves content invisible.
- **ScrollTrigger and pinning.** `HeroShowcase` pins on desktop only. Register plugins at module scope and use `gsap.matchMedia()` for breakpoint-specific motion.
- **Global element styles.** `section` gets vertical padding and `h1`–`h4` get preset sizes. Section headings override the size explicitly.
- **Theme is applied client-side.** Avoid markup that depends on the theme during server render, or you get hydration mismatches.
- **EmailJS without keys** shows a configuration error by design.
- **Windows.** The project is developed on Windows. Use PowerShell or Git Bash, and forward slashes in scripts.

---

# 12. Checks to run

Run these from the repo root and report the real output. Never claim a check passed without running it.

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `npm run dev` (port 3000) for any UI change, checking light and dark themes and mobile and desktop widths.

No test suite is configured. Do not add one unless asked. After any code change, run at minimum lint and the type check; add the build for big tasks.

Commit or push only when the user asks.

---

# 13. When in doubt

Keep it small. Use the relevant skill. Follow the design system. Never invent clients, numbers, or claims. Save a prompt and get approval before big changes. Run the checks. Share exact test steps.
