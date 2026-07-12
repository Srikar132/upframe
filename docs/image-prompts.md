# UPFRAME — AI image generation prompts

The site currently uses curated Unsplash photos (remote URLs) for all decorative
imagery so it works live immediately. To replace them with **cohesive, branded
generated art**, generate each image below (ChatGPT / Midjourney / etc.), drop the
file into `public/…`, and point the `src` back at the local path.

## Brand style — append to EVERY prompt
> Premium 3D render, studio lighting, matte + glossy materials, dark charcoal
> background (#111013), accent colours refined violet (#7C5DFA) and lime (#D4F242),
> soft rim light, subtle depth of field, clean and minimal, high detail, no text,
> no logos, no watermark. Cohesive set — same lighting and palette across all images.

## Aspect ratios
- Service cards / What-We-Build stack: **3:4 portrait** (or 4:5)
- About team: **4:5 portrait**
- Globe: **1:1 square**, subject centered (it's masked into a circle)

---

## Service cards (`components/main/our-services.tsx`) + What-We-Build stack (`components/main/hero-cards.tsx`)

1. **Brand Identity** → `public/services/brand-design.png`
   > A floating 3D arrangement of brand elements — a glossy lightbulb, colour
   > swatches, and geometric type blocks orbiting a central sphere.

2. **UI / UX Design** → `public/services/ux-design.png`
   > Floating translucent glass UI panels and dashboard cards layered in 3D space,
   > soft glow behind them.

3. **Web Development** → `public/services/web-apps.png`
   > Glowing 3D code panels and stacked browser windows with abstract `< />` tags,
   > rendered as frosted glass layers.

4. **Startup Launch / Websites** → `public/services/startup-branding.png`
   > A sleek 3D rocket or upward arrow made of glass and chrome bursting through a
   > minimal website wireframe, sense of momentum.

5. **Digital Strategy / Marketing** → `public/services/strategy.png`
   > An elegant 3D growth curve / rising bar chart made of flowing lime and violet
   > ribbons, data points as glowing spheres.

6. **Creative Coding** → `public/services/creative-coding.png`
   > A generative geometric sculpture — spirals and wireframe forms made of
   > particles, gallery-like, abstract and artful.

7. **AI Integrations** (our-services only) → `public/services/ai.png`
   > A glowing 3D neural network / brain made of connected nodes and light threads,
   > violet core with lime synapses.

8. **Data Security** (our-services only) → `public/services/security.png`
   > A 3D glass shield with a glowing keyhole/lock at its centre, protective light
   > rings, chrome and frosted materials.

## About team (`components/main/about.tsx`) → `public/about/team.png`
> A small, focused team of young developers/designers working together around
> laptops in a warm modern studio, candid and authentic, cinematic soft light.
> (Or a stylised 3D scene matching the brand set if you prefer non-photo.)

## Globe (`components/main/hero-mission.tsx`) → `public/hero/globe.png`
> A 3D stylised planet / globe made of a glowing network of connected points and
> arcs of light, violet landmasses with lime connection lines, dark space
> background, centered, 1:1.

---

## How to swap a generated image back to local
1. Save the file to the path noted above (e.g. `public/services/brand-design.png`).
2. In the component's data array, change the `image` value from the
   `https://images.unsplash.com/…` URL back to the local path
   (e.g. `"/services/brand-design.png"`).
3. Local images need no `next.config.ts` change; remote hosts do
   (`images.unsplash.com` and `res.cloudinary.com` are already whitelisted).
