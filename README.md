# Rocket City Chapter · Delta Waterfowl

Website for the Rocket City Chapter of Delta Waterfowl in Huntsville, Alabama.

It's a static site (HTML, CSS, and JS) with no build step. Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, and so on).

## Updating content

Everything that changes year to year lives in **`js/config.js`**:

- `banquet`: date, label, and venue. These drive the countdown and the calendar download.
- `links`: ticket, membership, and donation URLs.
- `email`: the chapter's contact address. The contact form needs it to work.
- `events`: chapter event cards.
- `sponsors`: sponsor names and logos by tier.
- `spots`: pins on the North Alabama flyway map.
- `media`: the hero video, photos, alt text, and credits. Photo slots stay hidden until their file exists in `assets/media/`.

Search for `PLACEHOLDER` to find every value that still needs real chapter info.

## Layout and motion

Section layouts follow GetLayers compositions: altitude-hero and altitude-stats (hero and banquet rail), artist-statement (intro), artist-process (the four pillars) and artist-footer. The motion is a small port of the GetLayers Kaleta runtime in `js/main.js`:
- Blocks fade and rise 12px once they're 15% on screen.
- Headings rise line by line out of a mask, 80ms apart.
- Photos open with a clip reveal.
- The days-to-banquet figure counts up.
- Buttons roll their letters on mouse hover.

Colors and fonts stay Delta's. There are no glow or glitch effects, and everything is shown instantly when the visitor has reduced motion turned on.

## Flyway map

The North Alabama map is a cloud-free Sentinel-2 satellite image from October 15, 2025, stored in `assets/media/sat/`. Each of the five areas also has its own close-up.
- **Pins and facts:** the pin positions (`mx`/`my`, as % of the image), facts and official links are in `spots` in `js/config.js`.
- **Credit:** the imagery is free to use, as long as the line "contains modified Copernicus Sentinel data" stays on the page.
- **Accuracy:** the facts were checked against official sources (USFWS, ADCNR) in December 2026. Rules change every season, so re-check the "Good to know" lines each year.

## Migration globe

The "From Delta Marsh to the Rocket City" section uses the GetLayers Dot Globe engine ("Paper" look), recolored to Delta navy. The flight path draws from Delta Marsh, Manitoba to Huntsville as you scroll.
- **Desktop:** the section pins in place while you scroll through it.
- **Phones:** the flight plays once when the globe comes into view.
- **Loading:** `assets/js/globe.js` (about 180 KB gzipped, three.js included) only loads when a visitor gets near the section.
- **Fallback:** browsers without WebGL see `assets/media/migration-globe.jpg` instead.

Source is in `src/globe/`. `entry.ts` is ours; the other files are the GetLayers engine, copied unchanged. To rebuild:

```
npm i three@0.158.0 esbuild
npx esbuild src/globe/entry.ts --bundle --minify --format=iife --outfile=assets/js/globe.js
```

## Brand compliance

Built to the Delta Waterfowl Brand Style Guide (2023 v2.0):

- Primary colors are #202945 and #006aa7, with the secondary palette used only as accents.
- Headlines use Libre Franklin, a free stand-in for the Franklin Gothic in the guide. Body text is Source Sans, and Libre Caslon is the serif accent (standing in for Adobe Caslon).
- Pages use black text on a white background, and every image has alt text.
- There are no glow effects or flashy animation.
- The four pillars appear in the official order: Duck Production, Habitat Conservation, Research and Education, HunteR3.
- The mission, vision, and "The Duck Hunters Organization™" tagline are quoted as written in the guide.
- The chapter logo (`assets/rocket-city-chapter-logo.jpg`) is shown unaltered at a 1:1 ratio and at least 1" tall.

Before going live, confirm with your regional director that the chapter logo and Delta marks are approved for use on the chapter website.
