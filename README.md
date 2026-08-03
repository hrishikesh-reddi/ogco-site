# O&G marketing site

Single-page marketing site for O&G (Agentic AI TRiSM). React + Vite + Tailwind.

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # -> dist/
```

## Where the content came from

All copy is drawn from `../Blue and Black Modern Brand Marketing Presentation_*.pdf`
(the 10-slide company profile). Nothing is invented: there are no customer logos,
testimonials, funding claims, metrics or awards on the page, because the deck
supplies none. The "Built for..." bar uses the deck's Target Audience slide in
place of the usual logo wall.

House style: no em dashes anywhere in the copy. Use a colon, a full stop, or a
comma instead.

## Type

Browserbase uses three commercially licensed families: **GT Planar** (display),
**Plain** (body) and **GT Standard Mono**. The scraped `.woff2` files sit in
`../browserbase-clone/assets/fonts/`, but shipping them would be using unlicensed
fonts, so this site does not.

Instead it uses the closest open-source match, chosen by rendering candidates
against the real GT Planar side by side:

| Role | This site | Browserbase |
|---|---|---|
| Display + body | Schibsted Grotesk (SIL OFL) | GT Planar / Plain |
| Mono labels | IBM Plex Mono (SIL OFL) | GT Standard Mono |

Schibsted Grotesk matches GT Planar's x-height, width and single-story `g`
closely. To switch to the real thing, buy a web licence from
[grillitype.com](https://www.grillitype.com) (GT Planar, GT Standard Mono) and
[optimo.ch](https://optimo.ch) (Plain), then change the `fontFamily` block in
`tailwind.config.js` and the font `<link>` in `index.html`.

## Motion

`src/components/Reveal.jsx` plus the motion block at the bottom of
`src/index.css`. The timing mirrors the reference build: a 16px rise and fade
over 0.8s with a 0.2s delay, triggered by IntersectionObserver. Pass `delay` to
stagger siblings in a grid, and `variant="media"` to give full-bleed art bands a
slower 1.1s settle. The hero art drifts on a 34s loop so the scene reads as live.

The whole system sits inside `@media (prefers-reduced-motion: no-preference)`, so
a visitor who asks for reduced motion gets the finished state with no hidden
initial step. If IntersectionObserver is unavailable, content shows immediately.

Highlights follow the reference too: solid colour blocks (`.mark`) are reserved
for the hero, and section headings use tinted text (`.hl`, `.hl-blue`).

## Art

`public/art/*.webp` are the `ogco_dithered_*.png` files from the parent folder,
cropped to 1440x728 to remove the "Meta AI" watermark that sat in the
bottom-right corner, then converted to WebP. Regenerate with:

```bash
ffmpeg -i ../ogco_dithered_<name>_<hash>.png -vf "crop=1440:728:0:0" tmp.png
cwebp -q 90 tmp.png -o public/art/<name>.webp
```

`public/team/*.webp` are the founder portraits extracted from pages 6 to 8 of the
deck, cropped to 4:5.

## Design reference

Layout, spacing and section rhythm follow `../browserbase-clone`, a scrape of
browserbase.com kept purely as reference.

## Before going live

- `src/components/Contact.jsx`: `CONTACT_EMAIL` is a placeholder
  (`hello@ogco.ai`). Replace it with the real inbox.
- Footer "Audience" links currently point at `#top`. Give them real destinations
  or drop the column.
- Add a favicon and an OG/social share image.

## Nav

Links are semibold and the current section is highlighted in orange, matching the
reference. `Nav.jsx` runs a scroll spy (IntersectionObserver over the linked
sections) and sets `aria-current` on whichever section owns the upper band of the
viewport.

## Section headings

No kicker labels above headings. The heading carries the section on its own, with
one tinted phrase (`.hl` / `.hl-blue`) doing the emphasis. The one exception is
the Orchestrate / Audit / Immunize labels on the platform cards, which are
content rather than restated section names.

The long-term heading uses `FillText.jsx`: words start muted and fill to ink one
by one as the block scrolls up, so the line ends in a single colour instead of
sitting permanently two-tone.
