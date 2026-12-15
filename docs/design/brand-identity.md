# NextJS Master — Brand identity

**Direction:** Stepped Brass N · Modular Engineering Foundations  
**Status:** Approved production identity, based on the supplied logo reference.

## Primary symbol

The brand mark is the stepped, modular N shown in the supplied reference. Its silhouette is built from a broad diagonal ribbon with a rounded upper-left join, a descending left leg, and three separate vertical pieces positioned above and below the diagonal.

The parts suggest configurable project foundations: independent structural elements arranged into one recognizable mark. Preserve this distinctive stepped silhouette. Do not simplify it into a generic letter N, rebuild it as a hexagon, or replace it with a generic code, cube, shield or terminal symbol.

## Wordmark

Use the exact two-line lockup: **NextJS** on the first line and **Master** on the second. Keep both lines bold, tightly tracked and left-aligned. The first line uses the theme's primary text color. The second line uses a left-to-right gradient between the two established brass accents: Antique Brass `#765300` to Deep Brass `#A17A27` in light theme, and Luminous Brass `#EBC45D` to Warm Brass `#C39A43` in dark theme. Keep the gradient restrained and readable; do not add a third decorative hue.

The shared website logo uses the same lockup in the header and footer. Footer/inverse placement keeps the geometry identical and uses the dark-theme brass gradient for `Master`.

## Color system

| Role | Light theme | Dark theme |
|---|---|---|
| Main ribbon | Antique Brass #765300 | Luminous Brass #EBC45D |
| Stepped fragments | Deep Brass #A17A27 | Warm Brass #C39A43 |
| First wordmark line | Ink #191A1D | Paper Text #F2F0E9 |
| Second wordmark gradient | #765300 → #A17A27 | #EBC45D → #C39A43 |

A restrained two-stop gradient shades the main ribbon and the `Master` wordmark using only the two theme brass tokens. Do not introduce extra colors, heavy metallic effects, glow, extruded depth, or a backing tile.

All logo and favicon SVGs have transparent backgrounds. The checkerboard in the supplied reference is only a transparency preview and is not part of the artwork.

## Typography

- **Instrument Sans:** stacked wordmark, display, UI, body and navigation.
- **IBM Plex Mono:** terminal, commands, package version, technical labels and code.

## Asset map

- `src/components/shared/logo.js` — responsive theme-aware logo used by header and footer.
- `public/brand/logo/logo-horizontal-light.svg` and `logo-horizontal-dark.svg` — transparent two-line lockups with brass gradient on `Master`.
- `public/brand/logo/symbol-brass.svg` and `symbol-pale-brass.svg` — theme-specific stepped symbols.
- `public/brand/logo/symbol-ink.svg` and `symbol-paper.svg` — monochrome stepped variants.
- `public/brand/icons/favicon-light.svg` and `favicon.svg` — matching transparent theme-specific favicons.
- `public/brand/icons/app-icon-light.svg` and `app-icon-dark.svg` — matching PWA variants.
- `src/app/icons/route.js` — PNG icon endpoint using the same five-part silhouette.
- `src/app/layout.js` and `public/manifest.json` — browser, Apple touch and PWA icon declarations.

## Implementation checks

- [ ] Header and footer show the stacked two-line wordmark.
- [ ] `Master` uses the matching two-tone brass gradient in both themes.
- [ ] Light and dark symbol/wordmark colors match the current theme.
- [ ] Favicon preserves the same stepped silhouette at 16px and 32px.
- [ ] Apple touch and PWA icon endpoints use the same mark.
- [ ] All logo SVG backgrounds remain transparent.
- [ ] No previous open-frame or simplified three-bar mark remains in active logo assets.
- [ ] Build and browser review pass.
