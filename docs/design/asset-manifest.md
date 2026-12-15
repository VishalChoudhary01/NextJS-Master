# Landing page asset manifest

This file records the visual assets that support the page story. Keep the page selective: visual layers should clarify the narrative, not become wallpaper.

## Section map

The local photos listed below are **selected candidates, not yet downloaded**. They must be self-hosted under `public/images/sections/` before any implementation references them. The rest of the page uses original project artwork or actual product evidence.

| Section | Local asset / status | Role and placement | Motion |
|---|---|---|---|
| Hero | None | The live-looking, semantic DOM terminal is the hero's product visual. | Copy/terminal reveal only; no image behind the terminal. |
| npm trust strip | None | Actual npm identity and server-fetched package facts. | Short reveal only. |
| The work before the work | Planned: `work-before-work.webp` from Pexels [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/). Not downloaded yet. | Masked right-side background behind the four-step sequence; warm paper/brass overlay protects copy. Replaces rough `setup-paper-layers.svg` and `setup-planes.svg` treatment. | Section-scroll drift ±18px; active-step trace remains linked to scroll. |
| Two approaches | Planned: `two-approaches-manual.webp` from Pexels [Printed Designs and Drawings over the Work Table — Tima Miroshnichenko](https://www.pexels.com/photo/printed-designs-and-drawings-over-the-work-table-6614747/) and `two-approaches-structured.webp` from Pexels [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/). Not downloaded yet. | One image backdrop per comparison half: manual paper/planning versus ordered architectural geometry. Use strong theme-aware masks and matched composition; avoid photo cards. | One-time stagger; very slight image drift (8–12px) on entry, no loop. |
| Behind the generator | `public/brand/artwork/workflow-layers.svg` | Existing project-owned architectural-layer vector behind the three-phase rail. | Section-scroll drift ±24px. Rail auto-plays once; active marker border traces once and active icon animates. |
| Real configurations | None | Actual DOM file-tree/architecture previews and source-backed project examples. | One-time reveal only; no selector form. |
| What shapes the output | Planned: `output-modular-model.webp` from Pexels [Close Up Shot of a Miniature Building — Steph](https://www.pexels.com/photo/close-up-shot-of-a-miniature-building-13727724/). Not downloaded yet. | Masked right-side image layer behind the static cause/effect architecture map; no photo-only content panel. | Section-scroll drift ±16px; map connectors reveal once. |
| UI primitives | None | Actual DOM specimens of the six supported shadcn primitives. | One-time reveal only. |
| Real CLI recording | Existing `public/video/nextjs-master-setup.mp4` and `public/images/webp/thumbnail/nextjs-master-setup - Trim - frame at 0m1s.webp`. | Actual recording and poster; no extra stock media or decorative frame. | Native video controls, no autoplay/parallax. |
| Validated output and reliability | None | Real pipeline diagram and failure/recovery explanation. | One-time reveal; no fake operation progress. |
| Final CTA | `public/brand/artwork/hero-framework.svg` | Existing project-owned vector artwork behind CTA content only. | Existing parallax: desktop ±28px, mobile ±14px. |
| Footer | None | Continuous Carbon/Ink surface. | No parallax. |

## Third-party image sources and download record

Pexels source pages were reviewed on **15 December 2026**. Their individual photo pages identify these candidates as free to use. The Pexels license permits website/app use and modification without requiring attribution; attribution is appreciated. Do not imply photographer/brand endorsement and do not redistribute the unmodified images as stock assets. License: https://www.pexels.com/license/.

| Planned local filename | Source page / creator | Planned role | Download status |
|---|---|---|---|
| `work-before-work.webp` | [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/) | Editorial blueprints/paper atmosphere behind the manual-setup sequence. | Selected; pending download and responsive crop review. |
| `two-approaches-manual.webp` | [Printed Designs and Drawings over the Work Table — Tima Miroshnichenko](https://www.pexels.com/photo/printed-designs-and-drawings-over-the-work-table-6614747/) | Conventional/manual comparison half. | Selected; pending download and responsive crop review. |
| `two-approaches-structured.webp` | [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/) | Choose-first/structured comparison half. | Selected; pending download and responsive crop review. |
| `output-modular-model.webp` | [Close Up Shot of a Miniature Building — Steph](https://www.pexels.com/photo/close-up-shot-of-a-miniature-building-13727724/) | Modular architecture/output explanation. | Selected; pending download and responsive crop review. |

For each downloaded asset, record the actual retrieval date, creator, source page, license, original dimensions and final optimized dimensions. Download the original from the Pexels source page, create a compressed WebP/AVIF version locally and never hotlink the production page. The selected assets must be checked for readable negative space at 1440, 1024, 768, 390 and 360px widths before being accepted.

The old Pexels beige-wall candidate is no longer part of the plan. The new photos are intended as subtle masked layers that reinforce the product story, not as full-bleed wallpaper.

## Quality rules

- Keep decorative artwork pointer-inert and hidden from assistive technology.
- Use a contrast mask so content remains first.
- Use responsive crops and compressed local formats for raster assets.
- Use only Motion scroll transforms; do not update React state on every scroll event.
- Under reduced motion, stop decorative parallax and autoplay sequences.
- Do not add an image to every section. Preserve whitespace and vary section composition intentionally.
