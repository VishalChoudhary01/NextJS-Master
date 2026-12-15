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
| Real configurations | One source-backed output workspace: a dominant Landing Page file-tree preview with concise Website and Dashboard summaries. | Plain theme-aware section surface only. Remove the diagonal/line-field artwork; no stock photo, grid, radial field or replacement background pattern. The real file tree provides the visual structure. |
| What shapes the output | Three-stage Inputs → Resolve → Write editorial sequence, a static choice-to-output ledger, then the five-chapter capability reading scene. | Keep the first three stages in normal flow; do not add a second sticky rail. No decorative grid or full-width photo behind the explanation. Use the matched chapter photographs only in the shared right-side image stage behind the frosted capability panels. |
| Capability architecture stories (within What shapes the output) | Transparent five-step vertical rail at left; one shared right-side image viewport behind the normal-flow chapter panels. The active chapter determines the visible photograph. | Keep the rail image-free and the right image viewport sticky within the section. Crossfade the five semantically matched existing photos over 580–650ms with a subtle scale settle. Foreground glass: approximately 92% light / 95% dark, 20–24px blur, fine border, 3–4px radius. Keep all text inside the glass plane; no separate photo column, duplicated images, diagonal overlays or horizontal breakout. |
| UI primitives | One quiet full-bleed Unsplash photograph with a fine local drafting overlay. The centered six-tile bento remains the focal point on opaque, theme-aware surfaces. | The selected image is rendered at 8.5% light / 6.5% dark opacity; the SVG overlay is 7.5% / 5.5%. Image treatment, bento layout and all section styling use Tailwind v4 utilities in JSX; no section-specific `globals.css` selectors. |
| Real CLI recording | The real recording and poster remain the only media. Implemented cinematic monitor ambience uses broad, diffuse Antique Brass and warm-graphite radial light with a soft Carbon vignette behind the video column. | No image or texture asset. The old coordinate grid and diagonal trace have been removed. Radial gradients live in Tailwind CSS v4 utilities in JSX and reveal once with Motion. No overlay on video pixels, stock photo, parallax, cursor tracking, autoplay or scroll-scrubbed playback. |
| Validated output and reliability | Product-owned, seamless micro-speckle paper-grain texture plus one soft, off-centre brass-tinted radial light falloff. The source-backed execution path, conditional gates and recovery explanations remain the content focus. | Implemented asset: `public/brand/artwork/validation-paper-grain.svg` (committed). Speckles only—no strokes, directional scratches, paths, grids, geometry, topographic contours or straight lines. Light texture contrast 5–7%; dark 3–5%. Light falloff peak: Antique Brass 4–6% / Pale Brass 2–4%. Keep the workspace opaque. Implement all placement and effect styling with Tailwind CSS v4 utilities in JSX; no section-specific `globals.css` selectors. |
| Final CTA | Low-opacity Motion SVG framework derived from `public/brand/artwork/hero-framework.svg`; official npm brand mark supplied by the installed `SiNpm` icon from `react-icons/si`; restrained brass light falloff and Carbon edge vignette. | Implemented: Tailwind CSS v4 JSX utilities for static styling; Motion for framework/anchor assembly, headline reveal, command-token glyphs, spring-smoothed parallax and staged clipboard transfer. `SiNpm` uses the official npm red (`#CB3837`); no custom npm logo asset or new dependency. No CTA CSS selectors, stylesheets, keyframes, CSS transitions, bitmap or WebGL asset. |
| Footer | Continuous Ink/Carbon field plus a footer-only, wide architectural cutaway rendered inline by `src/sections/footer/footer-architecture-art.js`. It uses offset structural planes, open edges, supports and sparse anchor nodes; it is decorative environment art, not a logo or standalone mark. | Motion draws the linework once as part of the footer reveal. No downloaded image, CTA artwork reuse, logo treatment, grid wallpaper, parallax or looping motion. Keep the illustration in its own column, never behind navigation. |


**What shapes the output — implementation status, 15 December 2026:** The component uses the five existing, subject-matched photo URLs listed in its `capabilityVisuals` map. They are loaded into one shared right-side image viewport and crossfade behind the scrolling frosted chapter panels. No new artwork was introduced, and the chapter rail remains image-free. These photos are still external CDN assets rather than locally hosted repository files.


### UI primitives photographic texture reference

Use one selected image only. The remaining four URLs supplied during review are alternatives and are intentionally not used.

- Selected image: https://images.unsplash.com/photo-1632494425431-e8b9bc198390?w=1600&auto=format&fit=crop&q=75&ixlib=rb-4.1.0
- Treatment: one full-bleed crop, grayscale with restrained brass warmth in light theme; lower brightness and muted pale-brass tint in dark theme.
- Supporting artwork: `public/brand/artwork/shadcn-bento-texture.svg` as a fine drafting/registration overlay only.
- No multiple image planes, repeated image crops, or photo collage.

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
| Topographic contour linework | `public/brand/artwork/topographic-contours.svg` remains available as product artwork but is not assigned to Validation and recovery. | Original product artwork | Do not render this asset in the redesigned Validation and recovery section. |

Both Unsplash photo pages identify their images as free to use under the standard [Unsplash License](https://unsplash.com/license). The image sources are explicit CDN URLs in `src/app/globals.css`; do not construct or rewrite them dynamically.

**Download limitation for this pass:** outbound binary downloads from the image CDNs were unavailable in this environment. As requested, the page uses the exact verified CDN links rather than claiming these photographs are stored in the repository. When binary transfer is available, download the same originals from the linked source pages, optimize to WebP/AVIF, store under `public/images/sections/`, and replace only the corresponding CSS URLs. The topographic SVG is already local and self-hosted.

**Treatment rules:** keep the image crop contextual and subordinate; protect all copy with the existing frosted plane or section surface; preserve the light/dark contrast treatment; and keep a neutral CSS background fallback if an external image request fails. Do not reuse the paper texture as a global page overlay or add these assets behind the hero terminal, live output, or CLI recording.

---

## Validation and recovery texture

| Asset | Placement | Visual construction | Theme and accessibility |
|---|---|---|---|
| `public/brand/artwork/validation-paper-grain.svg` (committed) | Full-bleed background tile across the **Validated output and reliability** section, behind the centered content and opaque workspace. | Original, seamless 480×480 micro-speckle paper-grain tile. Uses only very small, irregular, non-directional speckles with varied size and opacity. No dashes, directional scratches, strokes, paths, diagonal/vertical/horizontal lines, grids, contour rings, geometric planes, icons or recognizable objects. Paired with one very soft, off-centre radial light falloff behind the workspace; Antique Brass 4–6% peak in light mode and Pale Brass 2–4% in dark mode. | Light: warm graphite/taupe speckles at 5–7% effective contrast on Paper. Dark: warm pale-grey speckles at 3–5% effective contrast on Carbon/Ink. Static, pointer-inert and `aria-hidden`. The workspace remains opaque; texture stays visible in surrounding negative space and does not compromise text contrast. No parallax or motion. |

The committed tile is used only by Validation and recovery. Do not reuse `shadcn-bento-texture.svg` or `topographic-contours.svg`; neither fits this section. Background URL, repeat size, opacity, radial light, positioning and responsive styling live in Tailwind CSS v4 utilities in JSX. No section-specific `globals.css` selectors are used.

## Planned UI primitives full-width texture — implementation pending

| Planned asset | Placement | Visual construction | Theme and accessibility |
|---|---|---|---|
| `public/brand/artwork/shadcn-bento-texture.svg` (not created yet) | Full-bleed background of the **UI primitives / shadcn** section, behind the centered content container and six-piece bento. | Original, product-owned artwork combining subtle paper grain, wide abstract architectural-shadow planes and sparse drafting/registration geometry. Avoid a dense grid, repeated topographic contours, decorative objects or photographic imagery. | Light: warm Paper with low-contrast graphite and antique-brass marks. Dark: Carbon/Ink with quiet border and pale-brass marks. Static, pointer-inert, `aria-hidden`, and softly masked around heading/metadata. Bento specimens remain on near-opaque raised surfaces. |

Create this file during the UI primitives implementation pass. It is a planned source path, not an existing repository asset. Do not use an external hotlinked texture or claim the SVG exists before it is committed.

