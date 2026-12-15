# Landing page asset and visual-pattern manifest

**Revision:** 15 December 2026  
**Source of truth:** design.md and scroll-motion-choreography.md

The landing page must not read as a stack of flat, solid-color sections. Use a selective mix of high-quality contextual photography, original code/file patterns, architectural grids and product-owned SVG artwork. Each visual must have a clear relationship to the section's story.

## Approved photography

## Generated visual assets

| Chapter | Asset | Subject | Treatment | Repository destination |
|---|---|---|---|---|
| Build / Foundation | `capability-build-foundation.webp` | Interlocking architectural base modules, layered stone and translucent glass construction volumes. | Warm ivory daylight, precise graphite seams, small brass accents; no text or logos. | `public/images/sections/capability-build-foundation.webp` |
| State & data | `capability-state-data.webp` | Two distinct organized data channels with connected translucent paths and structured nodes. | Same limestone/glass/brass art direction; balanced, legible flow; no diagrams with labels. | `public/images/sections/capability-state-data.webp` |
| Experience | `capability-experience.webp` | Controlled flowing translucent ribbons around stable architectural forms, suggesting motion and smooth interaction. | Soft highlights and restrained movement cues; no neon, glow or arbitrary abstract ribbons. | `public/images/sections/capability-experience.webp` |
| Forms | `capability-forms.webp` | Layered paper and glass sheets with precise fields and nested validation-like structure. | Clear modular layering, warm paper surfaces and fine brass edges; no readable form labels. | `public/images/sections/capability-forms.webp` |
| UI | `capability-ui-primitives.webp` | Tactile modular interface primitives represented as carefully arranged physical components. | Quiet controls, panels, dividers and icon-like forms; no fake screenshots or readable text. | `public/images/sections/capability-ui-primitives.webp` |

All five assets are separate chapter-specific illustrations in a shared warm-neutral Architectural Ink & Brass visual language. The active scene is displayed in its own left visual stage, apart from the reading copy. A restrained Ink tint in dark mode must preserve subject detail. The previously prepared single-image progress-rail concept is retired and must not be used for this section.

## Section-specific visual language

| Section | Visual treatment | Usage rule |
|---|---|---|
| Hero | Terminal is the primary product artifact. Add a visible coordinate/grid field and brass radial lighting in negative space around the composition, never behind terminal text. | No stock photo or decorative 3D object behind the terminal. |
| npm trust strip | Brand mark, quiet rule and small tonal surface shift. | Keep it visually compact; do not turn it into another panel grid. |
| The work before the work | Pexels IDE/Git photograph with a strong right-side crop and a theme-aware text scrim. The photograph stays visible; only its left edge blends into the section surface. | No notebook, pen, desk flat-lay or generic office image. No scroll parallax. |
| Two approaches | Each column gets a dedicated media window; no pattern or image sits directly behind the copy. Manual side uses an original fragmented file/config collage. Structured side uses a high-contrast geometric facade. A readable frosted glass plane overlaps the lower image edge and contains every word and step. | These are visual metaphors, not screenshots of actual generator output. Keep panel surface fill at 88–92%, blur backdrop, 4px radius and a fine border. Never add more list rows or duplicate the manual cleanup story. |
| Behind the generator | Existing workflow-layers.svg plus a visible route/phase grid and brass connector. | No stock photography. The sticky phase rail is the focal point. |
| Real configurations | Actual source-backed file-tree/output preview with a visible branching file/path pattern in the surrounding negative space. | No stock image. Never fabricate a screenshot or claim it is a live run. |
| What shapes the output | Pinned Inputs → Resolve → Write trace followed by a sticky chapter-specific visual stage on the left and five scrolling capability chapters on the right. | The active visual crossfades between five chapter-specific assets. Chapter copy remains on its own near-opaque surface; no image behind explanatory text. |
| Capability architecture stories | Five sequential chapters with a sticky, chapter-specific visual stage on the left and scrolling source-backed reading planes on the right. | The image changes with the active chapter: architectural foundations, connected state/data channels, flowing experience ribbons, layered form/schema sheets and tactile UI primitives. No left-side progress rail. A local circular ring sits around each chapter number in the right-hand content. Keep copy on near-opaque surfaces, never over the image. |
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
