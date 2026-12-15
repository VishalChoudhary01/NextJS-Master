# Landing page asset and visual-pattern manifest

**Revision:** 15 December 2026  
**Source of truth:** design.md and scroll-motion-choreography.md

The landing page must not read as a stack of flat, solid-color sections. Use a selective mix of high-quality contextual photography, original code/file patterns, architectural grids and product-owned SVG artwork. Each visual must have a clear relationship to the section's story.

## Approved photography

## Generated visual assets

| Section | Asset | Source | Role and treatment | Repository destination |
|---|---|---|---|---|
| Capability story rail | capability-spine-architecture-bg.webp | Original generated artwork, prepared from a 1024 × 1536 image and optimized to 768 × 1152 WebP (about 16 KB). No external photographer or stock-image license. | High-key warm-ivory architectural composition with translucent planes, soft daylight and quiet brass details. Use as a portrait crop behind the left pinned progress rail only. Keep a frosted pane above it; never place chapter copy directly on the raw image. | public/images/sections/capability-spine-architecture-bg.webp |

The optimized WebP is prepared for implementation in the current work session. Add it at the repository destination above when implementing the capability-story rail; do not substitute a dark blueprint/grid texture or an arbitrary stock image. Preserve the light image in light theme. In dark theme, reuse it beneath the near-opaque Ink glass pane with a restrained brightness reduction, not a high-contrast inversion.


| Section | Asset | Creator / source | Why it belongs | Live image URL |
|---|---|---|---|---|
| The work before the work | `problem-ide-git.webp` | Daniil Komov, [Programming Code Editors on Computer Screen — Pexels](https://www.pexels.com/photo/programming-code-editors-on-computer-screen-34803968/) | The frame visibly shows a code editor, project files and Git branch history. It represents the actual cleanup/configuration work described in this section. This replaces the unrelated notebook-and-pen idea. | https://images.pexels.com/photos/34803968/pexels-photo-34803968.jpeg?auto=compress&cs=tinysrgb&w=1800 |
| Two approaches — structured side | `structured-geometry.webp` | Unsplash, [Geometric pattern of a modern building facade](https://unsplash.com/photos/geometric-pattern-of-a-modern-building-facade-jFqtD4KMRd4) | A high-contrast diagonal module grid with strong light/shadow communicates repeatable structure. It contrasts with the manual side's fragmented file/config pattern. | https://images.unsplash.com/photo-1761700687440-492ccd7fb4bf?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=82&w=1800 |

## Section-specific visual language

| Section | Visual treatment | Usage rule |
|---|---|---|
| Hero | Terminal is the primary product artifact. Add a visible coordinate/grid field and brass radial lighting in negative space around the composition, never behind terminal text. | No stock photo or decorative 3D object behind the terminal. |
| npm trust strip | Brand mark, quiet rule and small tonal surface shift. | Keep it visually compact; do not turn it into another panel grid. |
| The work before the work | Pexels IDE/Git photograph with a strong right-side crop and a theme-aware text scrim. The photograph stays visible; only its left edge blends into the section surface. | No notebook, pen, desk flat-lay or generic office image. No scroll parallax. |
| Two approaches | Each column gets a dedicated media window; no pattern or image sits directly behind the copy. Manual side uses an original fragmented file/config collage. Structured side uses a high-contrast geometric facade. A readable frosted glass plane overlaps the lower image edge and contains every word and step. | These are visual metaphors, not screenshots of actual generator output. Keep panel surface fill at 88–92%, blur backdrop, 4px radius and a fine border. Never add more list rows or duplicate the manual cleanup story. |
| Behind the generator | Existing workflow-layers.svg plus a visible route/phase grid and brass connector. | No stock photography. The sticky phase rail is the focal point. |
| Real configurations | Actual source-backed file-tree/output preview with a visible branching file/path pattern in the surrounding negative space. | No stock image. Never fabricate a screenshot or claim it is a live run. |
| What shapes the output | Quiet solid surface with the pinned Inputs → Resolve → Write architecture rail. | No background grid, image or radial artwork behind copy. The consequence band follows the trace; five capability stories form a separate pinned chapter scene below it. |
| Capability architecture stories | Five sequential chapters with a pinned, image-backed reading-progress rail on the left and five separate capability reading planes on the right. The rail uses one vertical progress line and five numbered circular progress rings. | Confine the high-key generated architecture image to the left rail. Protect labels with a 90–92% light / 92–95% dark frosted glass surface and 20–24px blur. Right-side content stays image-free. Rings and connector follow reader scroll progress, never generator execution. |
| UI primitives | Original CSS-only brass/graphite registration points and connector geometry at the outer edges and negative space. Near-opaque configuration rail and specimen workspace; each real DOM sample sits on a distinct inset preview surface. | No photo or high-contrast drafting grid. Mask linework away from labels, descriptions and monospace source paths; do not turn the section into a dashboard. |
| Real CLI recording | The recording and poster provide the visual; an Ink terminal-coordinate field frames the recording without simulating terminal output. | No background stock image, autoplay or scroll-scrubbed playback. |
| Validated output and reliability | Blueprint-like route lines, node coordinates and technical boundary marks as an original CSS/SVG pattern. | Diagram remains factual and static except its one-time connector reveal. |
| Final CTA | Existing hero-framework.svg with a clear but restrained right-side presence. | Do not add another stock photo. |
| Footer | Continuous Ink/Carbon field with a fine brass separator and minimal structural pattern. | Keep the footer still and uncluttered. |

## Direct source and license verification

- Pexels identifies the selected IDE/Git image as a free-to-use photo, with a Free download action and creator shown on the source page: [source page](https://www.pexels.com/photo/programming-code-editors-on-computer-screen-34803968/).
- Pexels says photos and videos are free for personal and commercial use without mandatory attribution, subject to its prohibited-use rules: [Pexels license](https://www.pexels.com/license/) and [commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project).
- Unsplash identifies the selected geometric facade photo as free to use under the Unsplash License: [source page](https://unsplash.com/photos/geometric-pattern-of-a-modern-building-facade-jFqtD4KMRd4).
- Unsplash permits free commercial and non-commercial use, subject to its restrictions: [Unsplash License](https://unsplash.com/license).
- Preserve the creator and source page in this manifest. Do not imply endorsement by the photographer, the software shown in a photo, or any brand visible in an image. Respect identifiable people, trademarks and depicted third-party content.

## Image treatment — both themes

**Do not reduce the complete image layer to a low global opacity.** Use the actual image at full visibility and protect the text with local gradients and separate content surfaces.

Light theme:
- Keep the image at full opacity with neutral/grayscale treatment and a moderate contrast lift.
- Blend only the copy-side edge into the warm ivory section surface.
- Leave the subject side visually clear; do not place a full translucent white veil over the photograph.
- Use dark foreground text on the warm/neutral image areas only when contrast has been checked.

Dark theme:
- Keep the image at full opacity; use grayscale and a restrained brightness reduction rather than an opacity wash.
- Use a dark Ink gradient behind the text-side edge only.
- Preserve geometry, source-code detail and highlights. Do not let the image become a vague dark blur.

Responsive:
- Use a deliberately selected focal point for desktop and mobile. Do not simply shrink the desktop crop.
- Maintain a strong visible crop at 1440, 1280, 1024, 768, 390 and 360 CSS pixels.
- Keep explicit dimensions or aspect ratio to prevent layout shift.
- Use empty alt text and aria-hidden for background artwork; all meaning remains in headings, stage labels and diagrams.
- Keep a CSS pattern/gradient fallback if a remote request fails.

## Delivery decision

The current environment can commit source and documentation through the GitHub integration, but cannot fetch arbitrary external image binaries into the repository because outbound binary download is unavailable. Therefore:
- The two selected assets may use their exact CDN URLs as live background sources, as explicitly permitted for this project.
- Keep those URLs explicit in CSS. Do not build URLs dynamically or use an undocumented mirror.
- When binary transfer becomes available, download from the exact photo source pages and optimize self-hosted WebP/AVIF variants under public/images/sections/.
- Do not claim a photo is locally self-hosted until the optimized file exists in the repository.
- If a live source stops resolving, replace it only with another photo whose source page and license have been checked.

## Non-negotiable quality rules

- No notebook/pen flat-lay as a stand-in for developer setup work.
- No random stock photo merely to fill empty space.
- No global opacity wash that makes an image disappear in either theme.
- No stock photo behind the hero terminal, real CLI recording, actual output preview or footer.
- Use visual variety through image composition, meaningful patterns and section-specific artwork, not by placing a new bordered card in every section.
