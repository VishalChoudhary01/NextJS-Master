# Landing page asset manifest

This file records the visual assets that support the page story. Keep the page selective: visual layers should clarify the narrative, not become wallpaper.

## Section map

| Section | Local asset | Role | Motion |
|---|---|---|---|
| Hero | None | The live-looking, semantic terminal is the hero's product visual. | Copy/terminal reveal only; no image behind the terminal. |
| The work before the work | `public/brand/artwork/setup-paper-layers.svg` + `public/brand/artwork/setup-planes.svg` | A more visible, original layered-paper image treatment with fine drafting geometry and brass construction marks. It sits as a masked right-side background behind the manual-setup sequence; the existing plan-line art remains as a secondary layer. | Section-scroll Y drift: +24px to -24px. Reduced motion: 0px. |
| Two approaches | None | Editorial comparison and row rules make the contrast easier to scan. | One-time row reveal; no parallax. |
| Behind the generator | `public/brand/artwork/workflow-layers.svg` | Original architectural-layer illustration behind the three factual phases. | Section-scroll Y drift: +32px to -32px. The separate progress rail auto-plays once and is labelled illustrative. |
| Real configurations | None | The generated architecture/file-tree preview is the proof; do not replace it with stock dashboard imagery. | Selection changes only; no parallax. |
| Capabilities and UI primitives | None | Actual dependency mapping and DOM component examples. | Small content transitions only. |
| CLI proof | `public/video/nextjs-master-setup.mp4` and `public/images/webp/thumbnail/nextjs-master-setup - Trim - frame at 0m1s.webp` | The actual recording and its poster. | Native video controls; no autoplay/parallax. |
| Validation and reliability | None | Real DOM/SVG validation pipeline and source-backed explanation. | Reveal once; no background photo. |
| Final CTA | `public/brand/artwork/hero-framework.svg` | Existing project-owned vector artwork, behind the CTA content only. | Existing scroll parallax: desktop ±28px, mobile ±14px. |
| Footer | None | Continuous Carbon/Ink surface. | No parallax. |

## Third-party image policy

Unsplash and Pexels are approved sources for a standard free asset when a specific section genuinely benefits from photography. Download and self-host the optimized file under `public/images/sections/`; never hotlink the production page. Record the original photo page, creator, license, retrieval date, and any attribution requirement here. Avoid identifiable people, visible brands, and generic developer-at-a-laptop stock imagery.

The setup section uses a self-hosted, project-owned vector artwork rather than an externally hotlinked photograph. The layered-paper composition is an original SVG so it stays crisp at every crop, has no external runtime request, and can be kept at a carefully controlled contrast level. Third-party photography remains optional and must be downloaded, optimized and recorded here before it is shipped.

Pexels license: https://www.pexels.com/license/
Unsplash license: https://unsplash.com/license/

## Quality rules

- Keep decorative artwork pointer-inert and hidden from assistive technology.
- Use a contrast mask so content remains first.
- Use responsive crops and compressed local formats for raster assets.
- Use only Motion scroll transforms; do not update React state on every scroll event.
- Under reduced motion, stop decorative parallax and autoplay sequences.
- Do not add an image to every section. Preserve whitespace and vary section composition intentionally.
