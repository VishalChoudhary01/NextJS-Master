# NextJS Master — Brand identity (exploration)

**Direction:** Abstract Open Framework · Architectural Brass  
**Status:** Feature-branch exploration; not yet approved as the production identity.

## Concept

The symbol is an abstract open framework assembled from six independent geometric modules. The central aperture is intentional negative space. The separated parts communicate conditional assembly: selected pieces come together to form a complete project foundation. The mark is deliberately not a literal N, cube, orbit, or framework diagram.

## Design principles

- Distinctive silhouette and clear central negative space.
- Single-colour master artwork; no gradients, bevels, metallic texture, glow, or shadows in the core logo.
- Keep the symbol recognizable at 16px; test 16px and 24px browser-tab rendering before production approval.
- Use the standalone symbol for favicon, npm avatar, CLI prompt, and compact navigation.
- Use the horizontal lockup for website navigation and repository README.
- Treat any 3D or animated treatment as a separate expressive application. The static vector remains the source of truth.

## Color palette

| Token | Value | Intended use |
|---|---|---|
| Antique Brass | #765300 | Primary accent on light surfaces |
| Pale Brass | #EBC45D | Primary accent on dark surfaces |
| Paper | #FAF8F3 | Light background |
| Carbon | #14130F | Dark background |
| Ink | #191A1D | Light-theme text |
| Paper Text | #F2F0E9 | Dark-theme text |
| Light Muted | #5C5E60 | Secondary text on Paper |
| Dark Muted | #B6B1A4 | Secondary text on Carbon |

The brand accent is intentionally restrained. Use brass for primary actions, selected states, small markers, and brand artwork—not as a background for every component.

## Typography direction

- **Instrument Sans:** display, wordmark applications, UI, body, and navigation.
- **IBM Plex Mono:** terminal, commands, package version, technical labels, and code.

The SVG wordmarks reference these font families and remain editable text. Install the chosen font families in the application. Convert text to outlines only for fixed production/print masters.

## Asset map

- public/brand/logo/logo-horizontal-light.svg — primary lockup for light surfaces.
- public/brand/logo/logo-horizontal-dark.svg — primary lockup for dark surfaces.
- public/brand/logo/symbol-brass.svg — brass symbol for light surfaces.
- public/brand/logo/symbol-pale-brass.svg — pale-brass symbol for dark surfaces.
- public/brand/logo/symbol-ink.svg — monochrome ink symbol.
- public/brand/logo/symbol-paper.svg — monochrome paper symbol.
- public/brand/icons/favicon.svg — dark-background favicon.
- public/brand/icons/favicon-light.svg — light-background favicon.
- public/brand/icons/app-icon-*.svg — app icon lockups.

## Integration note

This branch adds a new brand asset namespace and does not replace the current logo files or change layout.js metadata. Once the mark is approved, update the existing logo component, favicon metadata, PWA manifest, Open Graph artwork, and README in a separate integration pass.

## Review checklist

- [ ] Confirm symbol recognition at 16px and 24px.
- [ ] Test one-colour reproduction and reversed monochrome.
- [ ] Check clear space and minimum-size rules.
- [ ] Check all logo and control color pairs against WCAG 2.2 AA.
- [ ] Confirm Instrument Sans and IBM Plex Mono are loaded by the app.
- [ ] Approve before replacing the existing production logo.
