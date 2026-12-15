# Landing page asset and visual-pattern manifest

**Revision:** 15 December 2026  
**Source of truth:** design.md and scroll-motion-choreography.md

The landing page must not read as a stack of flat, solid-color sections. Use a selective mix of high-quality contextual photography, original code/file patterns, architectural grids and product-owned SVG artwork. Each visual must have a clear relationship to the section's story.

## Approved photography

## Chapter-specific free photography

| Chapter | Asset | Photographer | Source page | Direct image URL | Why it belongs |
|---|---|---|---|---|---|
| Build / Foundation | `capability-build-foundation.jpg` | Ellis Lee | [Unsplash — concrete blocks](https://unsplash.com/photos/a-close-up-of-a-building-made-of-concrete-blocks-j4t4CpMuRdQ) | https://images.unsplash.com/photo-1680700688903-99102eaa0dcf?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000 | Concrete blocks directly represent a project's base structure and modular foundation. |
| State & data | `capability-state-data.jpg` | Brett Sayles | [Pexels — patch panel cables](https://www.pexels.com/photo/panel-cables-on-panel-patch-server-4330787/) | https://images.pexels.com/photos/4330787/pexels-photo-4330787.jpeg?auto=compress&dpr=1&h=750&w=1260 | Organized fiber connections communicate separate data paths and deliberate connections. |
| Experience | `capability-experience.jpg` | Steve A Johnson | [Pexels — flowing white render](https://www.pexels.com/photo/white-digital-image-in-close-up-shot-9841363/) | https://images.pexels.com/photos/9841363/pexels-photo-9841363.jpeg?auto=compress&dpr=1&h=750&w=1260 | Flowing white fabric/render gives motion and interaction a tangible visual metaphor. |
| Forms | `capability-forms.jpg` | Tima Miroshnichenko | [Pexels — form on clipboard](https://www.pexels.com/photo/a-person-filling-up-a-form-on-a-clipboard-6169648/) | https://images.pexels.com/photos/6169648/pexels-photo-6169648.jpeg?auto=compress&dpr=1&h=750&w=1260 | The actual form and clipboard directly represent input handling and validation. |
| UI | `capability-ui.jpg` | FOX | [Pexels — industrial switch on white wall](https://www.pexels.com/photo/industrial-light-switch-on-minimalist-wall-38101249/) | https://images.pexels.com/photos/38101249/pexels-photo-38101249/free-photo-of-industrial-light-switch-on-minimalist-wall.jpeg?auto=compress&dpr=1&h=750&w=1260 | A minimalist tactile switch represents purposeful controls and interface primitives. |

Pexels identifies its images as free to use and permits modification and website/app use without mandatory attribution, subject to its restrictions: [Pexels License](https://www.pexels.com/license/). The selected Unsplash photo is marked free under the [Unsplash License](https://unsplash.com/license), which allows commercial and non-commercial use. Keep the source pages linked in the project; do not imply endorsement by people or brands depicted.

Use the direct CDN URLs above as explicit sources. Do not construct URLs dynamically or substitute an unverified mirror. If a source stops resolving, choose another verified free image with the same semantic subject. The image stays behind the right-side frosted panel for its corresponding chapter. The left rail remains image-free. On mobile, each chapter keeps its matching image beneath its own glass content plane in normal document flow.

## Section-specific visual language

| Section | Visual treatment | Usage rule |
|---|---|---|
| Hero | Terminal is the primary product artifact. Add a visible coordinate/grid field and brass radial lighting in negative space around the composition, never behind terminal text. | No stock photo or decorative 3D object behind the terminal. |
| npm trust strip | Brand mark, quiet rule and small tonal surface shift. | Keep it visually compact; do not turn it into another panel grid. |
| The work before the work | Pexels IDE/Git photograph with a strong right-side crop and a theme-aware text scrim. The photograph stays visible; only its left edge blends into the section surface. | No notebook, pen, desk flat-lay or generic office image. No scroll parallax. |
| Two approaches | Each column gets a dedicated media window; no pattern or image sits directly behind the copy. Manual side uses an original fragmented file/config collage. Structured side uses a high-contrast geometric facade. A readable frosted glass plane overlaps the lower image edge and contains every word and step. | These are visual metaphors, not screenshots of actual generator output. Keep panel surface fill at 88–92%, blur backdrop, 4px radius and a fine border. Never add more list rows or duplicate the manual cleanup story. |
| Behind the generator | Existing workflow-layers.svg plus a visible route/phase grid and brass connector. | No stock photography. The sticky phase rail is the focal point. |
| Real configurations | Actual source-backed file-tree/output preview with a visible branching file/path pattern in the surrounding negative space. | No stock image. Never fabricate a screenshot or claim it is a live run. |
| What shapes the output | Pinned Inputs → Resolve → Write trace followed by a pinned five-step progress rail on the left and five image-backed frosted chapter panels on the right. | The right panel image changes with the active chapter. The left rail has a vertical reading-progress connector and five numbered square markers. The active marker uses a single clockwise 360° brass border trace; the number stays visible and no fill/check animation is layered over it. Text stays inside each near-opaque glass panel. |
| Capability architecture stories | Pinned left reading-progress rail and five right-hand scrolling chapter panels. Each chapter panel uses its matched photo beneath a frosted glass content plane. | Left: the vertical connector fills with scroll progress; the active numbered square gets one 360° clockwise border trace on chapter entry. Completed and upcoming markers remain quiet, with no checkmark or fill-sweep animation. Right: photo changes by active chapter, with 90% light / 94% dark glass, 20–22px blur and 3px radius. No text directly on raw image; no horizontal viewport breakout. |
| UI primitives | Full-bleed layered photographic texture across the section, framed by a local architectural drafting overlay. The centered six-tile bento remains the focal point; component specimens stay readable on lightly translucent, theme-aware surfaces. | Five user-supplied Unsplash CDN references are layered as irregular, grayscale/brass-toned image planes, with the local `public/brand/artwork/shadcn-bento-texture.svg` retained as a secondary drafting/registration overlay. Static, pointer-inert and responsive; source paths and controls remain legible. |
| Real CLI recording | The recording and poster provide the visual; an Ink terminal-coordinate field frames the recording without simulating terminal output. | No background stock image, autoplay or scroll-scrubbed playback. |
| Validated output and reliability | Blueprint-like route lines, node coordinates and technical boundary marks as an original CSS/SVG pattern. | Diagram remains factual and static except its one-time connector reveal. |
| Final CTA | Existing hero-framework.svg with a clear but restrained right-side presence. | Do not add another stock photo. |
| Footer | Continuous Ink/Carbon field with a fine brass separator and minimal structural pattern. | Keep the footer still and uncluttered. |


### UI primitives photographic texture references

These five image URLs were supplied for the shadcn section and are used as background layers only. They remain hotlinked from Unsplash and are not downloaded into the repository:

1. https://images.unsplash.com/photo-1594922234647-4ade6282c369?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
2. https://images.unsplash.com/photo-1632494425431-e8b9bc198390?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
3. https://images.unsplash.com/photo-1454117096348-e4abbeba002c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
4. https://images.unsplash.com/photo-1613679169453-ef00f3730ed4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
5. https://images.unsplash.com/photo-1520758594221-872948699332?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D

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


---

## Capability chapter imagery — shared desktop scene

The following free stock assets are reused by the shared desktop image stage and by each chapter's normal-flow image on tablet/mobile. All five image layers use one viewport and consistent crop sizing on desktop.

| Chapter | Subject and reason | Source |
|---|---|---|
| Build | Close architectural construction detail; represents the project's structural foundation and source setup. | Unsplash: https://unsplash.com/photos/a-close-up-of-a-building-made-of-concrete-blocks-j4t4CpMuRdQ |
| State & data | Organized server/network patch cables; represents connected client and server data paths. | Pexels: https://www.pexels.com/photo/panel-cables-on-panel-patch-server-4330787/ |
| Experience | Flowing abstract white form; represents motion, transitions and interaction behavior. | Pexels: https://www.pexels.com/photo/white-digital-image-in-close-up-shot-9841363/ |
| Forms | Person completing a paper form; directly represents input capture and validation. | Pexels: https://www.pexels.com/photo/a-person-filling-up-a-form-on-a-clipboard-6169648/ |
| UI | Physical interface control on a minimal wall; represents interface primitives and deliberate controls. | Pexels: https://www.pexels.com/photo/industrial-light-switch-on-minimalist-wall-38101249/ |

The component uses the image URLs and crop positions in capabilityVisuals within src/sections/what-shapes-output/what-shapes-output-section.js. Do not add generated art or unrelated architectural imagery to these chapter scenes. Keep the same assets until there is a clear subject-specific improvement.

---

## Ambient background assets — architectural, paper and topographic

These additions are deliberately limited to sections where the visual supports the section's meaning. The hero terminal and the CLI recording remain free of stock backgrounds.

| Treatment | Placement | Source / creator | Use |
|---|---|---|---|
| Abstract architectural shadows | Structured side of **Two Approaches** (`.comparison-visual--structured`) | [Unsplash — Abstract architectural detail with sharp angles and shadows](https://unsplash.com/photos/abstract-architectural-detail-with-sharp-angles-and-shadows-263K1s_H1gU), Mahdi Rezaei | A monochrome brutalist facade gives the structured approach a sense of deliberate geometry. The existing image scrim and frosted content plane remain responsible for legibility. |
| Minimal paper texture | Background layer of **Two Approaches** (`.comparison-section-scene::before`) | [Unsplash — A textured off-white background with subtle vertical lines](https://unsplash.com/photos/a-textured-off-white-background-with-subtle-vertical-lines-mSapmGSZGrQ), Alexander Nedviga | A low-opacity warm paper grain adds tactile depth to the neutral surface; it is not placed directly behind card copy. Light and dark themes use separate blend/filter treatment. |
| Topographic contour linework | **Validated output and reliability** (`.validation-blueprint-art`) | Original product artwork: `public/brand/artwork/topographic-contours.svg` | A restrained elevation-map pattern sits toward the right/negative-space side of the validation diagram and complements its existing route/node marks. It is not a background image behind labels or explanatory copy. |

Both Unsplash photo pages identify their images as free to use under the standard [Unsplash License](https://unsplash.com/license). The image sources are explicit CDN URLs in `src/app/globals.css`; do not construct or rewrite them dynamically.

**Download limitation for this pass:** outbound binary downloads from the image CDNs were unavailable in this environment. As requested, the page uses the exact verified CDN links rather than claiming these photographs are stored in the repository. When binary transfer is available, download the same originals from the linked source pages, optimize to WebP/AVIF, store under `public/images/sections/`, and replace only the corresponding CSS URLs. The topographic SVG is already local and self-hosted.

**Treatment rules:** keep the image crop contextual and subordinate; protect all copy with the existing frosted plane or section surface; preserve the light/dark contrast treatment; and keep a neutral CSS background fallback if an external image request fails. Do not reuse the paper texture as a global page overlay or add these assets behind the hero terminal, live output, or CLI recording.

---

## Planned UI primitives full-width texture — implementation pending

| Planned asset | Placement | Visual construction | Theme and accessibility |
|---|---|---|---|
| `public/brand/artwork/shadcn-bento-texture.svg` (not created yet) | Full-bleed background of the **UI primitives / shadcn** section, behind the centered content container and six-piece bento. | Original, product-owned artwork combining subtle paper grain, wide abstract architectural-shadow planes and sparse drafting/registration geometry. Avoid a dense grid, repeated topographic contours, decorative objects or photographic imagery. | Light: warm Paper with low-contrast graphite and antique-brass marks. Dark: Carbon/Ink with quiet border and pale-brass marks. Static, pointer-inert, `aria-hidden`, and softly masked around heading/metadata. Bento specimens remain on near-opaque raised surfaces. |

Create this file during the UI primitives implementation pass. It is a planned source path, not an existing repository asset. Do not use an external hotlinked texture or claim the SVG exists before it is committed.

