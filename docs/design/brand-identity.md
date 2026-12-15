# NextJS Master — Brand identity

**Direction:** Structured N · Modular Engineering Foundations  
**Status:** Approved production identity

## Brand idea

NextJS Master gives developers a reliable, intentional foundation for a new Next.js project. Its identity represents the moment separate structural parts become one coherent system: a clear starting framework that makes the next build easier.

## Primary symbol — Structured N

The mark is a custom geometric N assembled from three connected structural rails:

- Two vertical rails establish the left and right boundaries of a project foundation.
- One diagonal bridge joins them into a single, recognizable structure.
- The two-color construction gives the diagonal a secondary material tone without adding fragile detail or visual noise.

The result is an engineered monogram rather than a literal terminal, generic code symbol, cube, shield, or hexagonal badge. The joined geometry communicates modularity and a deliberate foundation while retaining a simple N silhouette.

The previous six-piece open-frame mark is retired and must not be reused in new product surfaces.

## Design principles

- Use the same geometry in every theme and logo size.
- Keep the master symbol flat, crisp and vector-first.
- Use no gradients, bevels, metallic texture, glow, shadows, tile, or background shape in the logo artwork.
- Keep standalone symbol and horizontal lockup backgrounds transparent.
- Use the symbol independently for favicons, app icons, compact navigation and repository avatars.
- Use the horizontal lockup for README and brand-document applications.
- Keep the silhouette bold enough to survive 16px and 24px rendering.
- Use a single-color monochrome version when reproduction constraints require it.
- Treat motion or expressive 3D as a separate application; the static SVG remains the source of truth.

## Color system

The logo uses the two theme-aware brand accent colors. Each theme uses its own pair; do not combine the light and dark pairs in one mark.

| Semantic role | Light theme | Dark theme |
|---|---|---|
| Primary rail | Antique Brass #765300 | Luminous Brass #EBC45D |
| Diagonal bridge | Deep Brass #A17A27 | Warm Brass #C39A43 |

All logo artwork is transparent. Paper, Carbon, Ink and Paper Text remain interface surface/foreground tokens; they are not baked into the logo background. The wordmark follows the primary accent in the website header. Dark-only footer placements may use Paper Text for legibility while retaining the dark-theme brass symbol.

## Typography

- **Instrument Sans:** wordmark applications, display, UI, body and navigation.
- **IBM Plex Mono:** terminal, commands, package version, technical labels and code.

The horizontal SVG wordmarks use Instrument Sans with sensible system fallbacks. The in-app wordmark uses the loaded Instrument Sans font.

## Asset map

- src/components/shared/logo.js — shared, theme-aware website logo used by navigation and footer.
- public/brand/logo/logo-horizontal-light.svg — transparent horizontal lockup for light surfaces.
- public/brand/logo/logo-horizontal-dark.svg — transparent horizontal lockup for dark surfaces.
- public/brand/logo/symbol-brass.svg — two-tone symbol for light surfaces.
- public/brand/logo/symbol-pale-brass.svg — two-tone symbol for dark surfaces.
- public/brand/logo/symbol-ink.svg — monochrome ink symbol.
- public/brand/logo/symbol-paper.svg — monochrome paper symbol.
- public/brand/icons/favicon-light.svg — transparent light-theme favicon.
- public/brand/icons/favicon.svg — transparent dark-theme favicon.
- public/brand/icons/app-icon-light.svg and app-icon-dark.svg — transparent theme variants for app/icon applications.
- src/app/icons/route.js — matching PNG icon endpoint for browser, Apple touch and PWA fallbacks.
- src/app/layout.js — theme-aware favicon declarations and generated touch icon.
- public/manifest.json — PWA icon declarations using the new brand symbol.

## Integration and verification

The shared Logo component now uses the Structured N in light and dark themes, including the footer's inverse placement. Favicon SVGs are transparent and theme-selected through metadata; PNG fallback icons are generated from the same SVG geometry and brand colors. The old blue icon tile and generic white N have been removed from the generator route.

Before release, verify:
- [ ] Inspect the mark at 16px, 24px, 32px, and 180px in actual browser/device rendering.
- [ ] Check favicon selection in light and dark system appearance.
- [ ] Check Apple touch and PWA installation icons.
- [ ] Confirm transparent backgrounds on all standalone SVG assets.
- [ ] Confirm no production page or README still links to the retired six-piece symbol.
- [ ] Run the production build and review the generated metadata links.
