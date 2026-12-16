# NextJS Master — Brand identity

**Direction:** Stepped Brass N · Modular Engineering Foundations  
**Status:** Approved production identity, based on the supplied logo reference.

## Primary symbol

The brand mark is the stepped, modular N shown in the supplied reference. Its silhouette is built from a broad diagonal ribbon with a rounded upper-left join, a descending left leg, and three separate vertical pieces positioned above and below the diagonal.

The parts suggest configurable project foundations: independent structural elements arranged into one recognizable mark. Preserve this distinctive stepped silhouette. Its secondary segmented stroke stays visibly slimmer than the main vertical strokes, with a small deliberate open gap. Do not simplify it into a generic letter N, rebuild it as a hexagon, or replace it with a generic code, cube, shield or terminal symbol.

## Wordmark

The exact lockup is a single horizontal line: **standalone N symbol + NextJS Master**. Keep the N as an independent symbol, followed by the complete `NextJS` wordmark; never use the symbol as the first letter of the text. Keep `NextJS` and `Master` on the same baseline with a compact optical gap. **NextJS** uses the theme's primary text color. **Master** uses the shared `BrandGradientText` component and a left-to-right gradient between the two established brass accents: Antique Brass `#765300` to Deep Brass `#A17A27` in light theme, and Luminous Brass `#EBC45D` to Warm Brass `#C39A43` in dark theme.

The shared website logo uses this one-line lockup in header and footer. Footer/inverse placement keeps the geometry identical and uses the dark-theme foreground and brass gradient. The SVG horizontal lockups must follow the same one-line baseline.

## Color system

| Role | Light theme | Dark theme |
|---|---|---|
| Main ribbon | Antique Brass #765300 | Luminous Brass #EBC45D |
| Stepped fragments | Deep Brass #A17A27 | Warm Brass #C39A43 |
| NextJS wordmark | Ink #191A1D | Paper Text #F2F0E9 |
| Master wordmark gradient | #765300 → #A17A27 | #EBC45D → #C39A43 |

Keep gradients limited to the selected brass tokens. Do not introduce extra colors, heavy metallic effects, glow, extruded depth, or a backing tile.

All logo and favicon SVGs have transparent backgrounds. The checkerboard in the supplied reference is only a transparency preview and is not part of the artwork.

## Reusable gradient highlight

Use `src/components/shared/brand-gradient-text.js` for selected emphasis inside headings and the `Master` wordmark. It is an inline text component backed by the semantic `--brand-gradient-from` and `--brand-gradient-to` tokens. Define the pair in the light root, dark theme and `.brand-dark-section` scope so a dark section remains correctly colored even when the page theme is light. Apply the gradient only to the intentional emphasis, never to an entire heading phrase by default.

## Typography

- **Instrument Sans:** one-line wordmark, display, UI, body and navigation.
- **IBM Plex Mono:** terminal, commands, package version, technical labels and code.

## Asset map

- `src/components/shared/logo.js` — responsive one-line theme-aware logo used by header and footer.
- `src/components/shared/brand-gradient-text.js` — reusable light/dark brass gradient for selected heading phrases and the `Master` wordmark.
- `public/brand/logo/logo-horizontal-light.svg` and `logo-horizontal-dark.svg` — transparent one-line lockups.
- `public/brand/logo/symbol-brass.svg` and `symbol-pale-brass.svg` — theme-specific stepped symbols.
- `public/brand/logo/symbol-ink.svg` and `symbol-paper.svg` — monochrome stepped variants.
- `public/brand/icons/favicon-light.svg` and `favicon.svg` — matching transparent theme-specific favicons.
- `public/brand/icons/app-icon-light.svg` and `app-icon-dark.svg` — matching PWA variants.
- `src/app/icons/route.js` — PNG icon endpoint using the same five-part silhouette.
- `src/app/layout.js` and `public/manifest.json` — browser, Apple touch and PWA icon declarations.

## Implementation checks

- [ ] Header, footer and intro loader show the standalone N followed by `NextJS Master` on one line.
- [ ] The secondary segmented stroke is visibly thinner than the main vertical strokes and keeps its open gap.
- [ ] `Master` uses the matching two-tone brass gradient in both themes.
- [ ] Light and dark symbol/wordmark colors match the current theme.
- [ ] Favicon preserves the same stepped silhouette at 16px and 32px.
- [ ] Apple touch and PWA icon endpoints use the same mark.
- [ ] All logo SVG backgrounds remain transparent.
- [ ] Build and browser review pass.
