# Bugiri Farms: plan

A new site for the **Bugiri Farms** powder range, built from the six jar photos
(moringa, garlic, beetroot, carrot, potato, onion; 100 g glass jars, "Wellness By Natural Farming").

It combines two existing sites:
- **Ecodry** (`ecodry.inishchithava.workers.dev`): the product hero slider (front pack with the
  others fanned behind it, colour theme per product, wavy hill at the bottom, arrows and pill dots,
  autoplay), "How to use" in 4 steps, category and featured grids, milestones, story, farm visit.
- **Bugiri Naturals** (`localhost:5180`): the intro (dark green loader with the emblem and a
  bamboo bugiri progress bar, then a full-bleed Nilgiri hills photo with mist and a big serif line,
  "Play the music" flute toggle) and its natural, quiet feel: real photos, mist, soft grain.

## Assets
- `_src/*.jpg`: the six photos (1280×1280), unchanged.
- `_cut/jar/*.png`: each jar alone, background removed with rembg isnet-general-use (free, local; BiRefNet ran out of memory on 8 GB). The jar
  is cropped from the photo first so only the jar is kept.
- The original photos stay in use as the natural backdrops (blurred behind the slider, full in
  the field gallery and product sheet), so the site never looks like cut-outs on a flat colour.
- From 5180: hills/mist photos (`public/photos`), emblem SVG, the flute synth (`flute.ts`).

## Stack
Vite + TypeScript, GSAP (+ ScrollTrigger), Lenis. No React and no three.js; there is no 3D here.
Dev server: launch entry `bugiri-farms`, port 5197.

## Design
- Palette from the jar labels: moringa `#2F4A35`, garlic `#3A302B`, beetroot `#6B1F2F`,
  carrot `#6B2E1E`, potato `#4D3A2C`, onion `#55253F`. Page cream `#F5EFE3`, ink `#1F1A14`,
  gold accent `#B8893B`, intro green `#17261C` (from 5180).
- Type: Cormorant Garamond for headings (close to the jar's serif), Manrope for body text.
- From the UI/UX Pro Max design system (`design-system/bugiri-farms/MASTER.md`): the
  scroll-storytelling pattern, a colour per chapter, 4.5:1 contrast, visible focus,
  reduced motion. Its "liquid glass" style and black-and-gold palette don't fit natural farming,
  so they are not used.

## Page (single home page, with an in-page product sheet)
1. **Loader**: emblem, "Bugiri Farms", a bamboo bar with six holes that light up as the jars load.
2. **Intro**: hills photo, two drifting mist layers, "Soil to soul" rising word by word, the
   tagline, "Play the music", a scroll cue. The photo slowly zooms and the mist thickens as you scroll.
3. **Hero slider (Ecodry)**: the active jar in front, the next two behind it, smaller and rotated.
   The blurred photo of the active product sits behind, tinted with its label colour, under a wavy
   hill. Slide change: the front jar sweeps out with a turn, the stack moves up, the title and
   text change letter by letter, the colours crossfade. Arrows, pill dots, swipe, keys, autoplay
   (stops on hover, focus and reduced motion).
4. **How to use**: 4 steps (scoop, add, stir, enjoy).
5. **Our powders**: grid of six cards (jar on its label colour; hover lifts the jar). A card opens
   the product sheet: the full photo, description, uses, badges, price, enquire.
6. **From the field**: pinned horizontal gallery of the six full photos (scroll moves them
   sideways); falls back to a normal swipe row on mobile and with reduced motion.
7. **Our promise**: 100% natural, no preservatives, no chemicals (the three jar badges).
8. **Story + visit the farm + footer**.

## Check
1440, 768 and 375 widths; no console errors; no sideways scroll; keyboard use and focus work;
reduced motion is respected; `npm run build` passes.
