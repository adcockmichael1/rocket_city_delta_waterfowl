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
