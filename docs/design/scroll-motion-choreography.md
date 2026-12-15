# NextJS Master — Scroll Motion & Scene Choreography

**Status:** Implementation-ready motion specification  
**Revision:** 15 December 2026  
**Repository:** `VishalChoudhary01/NextJS-Master`  
**Branch:** `feature/abstract-brass-brand-identity`  
**Parent specification:** [design.md](./design.md)  
**Asset register:** [asset-manifest.md](./asset-manifest.md)

This is the implementation authority for scroll behavior, section motion, sticky scenes, image depth and motion QA. It is deliberately more specific than a mood board: each motion has a reason, a trigger, a bounded range, a reduced-motion fallback and a pass condition.

---

## 1. Diagnosis: why the current page reads as flat

The current implementation has motion, but not enough *variation in the way the page tells its story*.

1. Most content sections use the same entrance recipe: opacity from 0 to 1 with a small vertical offset. The individual durations and delays vary slightly, but the visual grammar does not.
2. The page is mostly a sequence of normal-flow sections. Content enters the viewport, but the relationship between scroll position and the composition rarely changes.
3. Existing artwork drift is mostly decorative. It gives a little background movement without changing the hierarchy or helping the visitor understand the section.
4. The two progress sections do not yet create a sufficiently distinct reading experience. A progress line alone is not a sticky narrative.
5. The images were selected in an earlier pass but were not downloaded, and the CSS textures temporarily filled the empty visual areas. Those textures should not be mistaken for the intended final art direction.
6. The implementation has no page-wide motion budget. As a result, effects can be added section by section without a rule for how much movement is appropriate or how adjacent sections should contrast.

**Design decision:** the page will not make every section move. It will use a deliberate mix of static editorial sections, one self-running manual process, one sticky three-phase narrative, two diagram-led reveals and a small number of photographic depth layers. This creates rhythm by changing composition and scroll behavior—not by increasing animation everywhere.

## 2. Motion principles and hard limits

### 2.1 One primary motion story per section

Every section may have:
- **One primary motion:** the action that makes the section's idea easier to understand.
- **At most one supporting motion:** a subtle entrance, a single image drift or a small icon response.

A section must not combine a sticky panel, a progressing connector, image parallax, staggered cards and looping icon animation at the same time.

### 2.2 Motion is tied to meaning

| Motion type | Use it when | Do not use it for |
|---|---|---|
| Scroll-linked progress | The visitor is moving through an ordered explanation | Decorative lines or fake install/build progress |
| Sticky narrative | A persistent index or visual needs to remain available while related copy is read | A section that only contains a short heading and one paragraph |
| SVG path reveal | A visible relationship or data flow is being explained | Generic decoration with no information value |
| Clip reveal | A photograph or a large visual is being introduced as a scene | Every paragraph or every card |
| Parallax | A genuine background layer needs subtle depth behind readable content | Foreground text, controls, terminal output or video |
| Stagger | Related items need a clear reading order | Every item in every section |
| Icon playback | The icon is an active state or meaningful action | All icons, decorative icons or an endless animation loop |

### 2.3 Performance budget

- Animate only `transform`, `opacity`, SVG `pathLength` / stroke dash values and carefully bounded `clip-path` reveals.
- Do not animate width, height, grid tracks, margins, padding, top/left or layout-affecting properties during scroll.
- Use Motion values from `useScroll` and `useTransform` for continuous movement. Do not call React state setters on every scroll frame.
- Use `useInView` / Intersection Observer for discrete active-section and active-step changes.
- Use `viewport={{ once: true }}` for one-time reveals. Do not replay entrance sequences whenever a visitor scrolls slightly up and down.
- Do not use `transition-all`.
- Avoid permanent `will-change` on every section. Apply it only to a layer that is actively transformed.
- Do not add Three.js or WebGL for these scenes. The existing product visuals, SVG paths and photographs are sufficient.

### 2.4 Timing and easing tokens

| Token | Value | Use |
|---|---:|---|
| Micro feedback | 140–200ms | Button, theme glyph, inline control response |
| Content reveal | 360–480ms | Heading, paragraph group, diagram group |
| Scene reveal | 520–680ms | Large image mask or primary product visual |
| Child stagger | 55–85ms | A short, related sequence; cap total delay at 240ms |
| Active marker trace | 420–560ms | One-time perimeter draw |
| Image parallax | 8–16px | Desktop-only background depth |
| Hero entrance | 650–850ms | Copy first, terminal second |
| Sticky stage change | 180–260ms | Marker / phase emphasis; do not shift the content layout |

Primary easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Use linear mapping only for scroll-linked progress. Keep opacity changes subtle; do not dim readable copy while it is in its active reading region.


### Shared CTA interaction contract

- **Solid:** a single Motion-driven diagonal highlight sweep on hover/focus, a 1px lift and a small trailing-icon nudge. The brass gradient remains theme-token driven and does not animate between unrelated hues.
- **Outline:** a Motion SVG perimeter trace draws once on hover/focus while a low-opacity brass wash passes across the surface. Keep the outline visibly secondary.
- Both variants use the same 140–200ms feedback rhythm, 4px radius and visible focus ring. No CSS keyframes, custom button stylesheet, particle burst, continuous glow or bounce.
- Under reduced motion, keep the button fully styled and functional but render the decorative sweep/trace and lift in their resting state.

### 2.5 Reduced motion is a designed state

When `prefers-reduced-motion: reduce` is enabled:
- All copy, diagrams, code, images and navigation remain visible without waiting for an animation.
- Disable parallax, sticky storytelling, automatic sequences, path-draw playback and animated icon playback.
- Render progress diagrams in a stable final explanatory state. This is a visual diagram, not a live operation.
- Keep the manual progress line as a static connector; do not imply that the user completed any setup.
- Keep focus, active-step labels and current video chapter state understandable without movement.
- Do not hide content until Motion hydrates.


### Theme-switch reveal

The theme switch is an instant state update with a circular incoming-snapshot reveal.

- The custom theme provider applies the new root class and native `color-scheme` synchronously inside the View Transition update callback.
- On activation, calculate the circle origin from the toggle's viewport centre and the final radius from the farthest viewport corner.
- Wait for `transition.ready`, then use the Web Animations API to animate `::view-transition-new(root)` from a zero-radius circle to the full-viewport radius. The incoming dark snapshot expands over light; the incoming light snapshot expands over dark.
- Keep the old snapshot static underneath. Disable the default old/new crossfade with `isolation: auto`, `animation: none` and `mix-blend-mode: normal` on the snapshot pseudo-elements.
- Use approximately 560ms with a smooth ease-out curve. The theme itself must already be active; the reveal never delays the palette.
- Browsers without the View Transition API or pseudo-element animation support, and reduced-motion users, receive an immediate theme update with no reveal fallback.
- Rapid repeated clicks always settle on the latest requested theme. No stale update callback may restore the previous destination.


---

## 3. Page-wide scroll choreography

The landing page has four kinds of section behavior:

- **Still editorial scenes:** npm trust strip, Real configurations and CLI recording. Their value comes from typography, evidence and composition—not generic entrance effects. The footer is a separate, bounded closing scene with one coordinated reveal and no movement after it settles.
- **Designed specimen scene:** UI primitives uses one full-width Unsplash image with a local drafting overlay and six distinct, bounded component previews. The background stays still while the six previews animate once; it does not become a continuous dashboard animation.
- **Auto-running scene:** The work before the work runs its own four-step loop after first entry. Scroll position never controls its progress or active stage.
- **Scroll-aware scenes:** Behind the generator, What shapes the output and Validated output use viewport entry to update a sticky narrative or reveal a factual diagram. They do not use a scroll scrub for the manual setup sequence.
- **Contextual visual scenes:** The work before the work and Two approaches use relevant photography; hero uses coordinate geometry, Real configurations uses file-tree paths, UI primitives uses one selected Unsplash image plus a local drafting overlay, and CLI proof uses diffuse Carbon/Antique Brass monitor ambience behind the video. Validation and recovery uses a static fine-grain paper texture and a diffuse tonal light falloff behind its source-backed process content—never linework or a background diagram.
- **Depth:** Images stay visible and contrast-masked rather than being faded into wallpaper. Patterns use theme-aware tokens so they remain legible in both themes.

| Order | Section | Primary behavior | Supporting behavior | Sticky? | Parallax? |
|---:|---|---|---|---|---|
| 01 | Header | Sticky navigation surface changes after scroll threshold | Mobile menu enters/exits | Header only | No |
| 02 | Hero | Copy and terminal enter as two separate beats; terminal runs its own bounded transcript | Coordinate grid and brass radial field live in the negative space, never behind terminal text | No | No |
| 03 | npm trust strip | Remains still and readable | None | No | No |
| 04 | The work before the work | Four-step connector runs a continuous 10.4-second auto-loop after first viewport entry | Active icon and marker advance through the four stages; a soft invisible reset restarts the loop | No | No |
| 05 | Two approaches | Two isolated visual windows reveal from opposite edges; glass content planes lift into place | Step rows stagger once inside the readable foreground planes | No | No |
| 06 | Behind the generator | Sticky phase rail tracks three narrative blocks as they enter the reading zone | One-time icon playback and marker/check transition | **Yes, desktop only** | Existing SVG layer: 8–10px |
| 07 | Real configurations | Primary file-tree visual reveals in a controlled sequence | File-tree branch/path pattern fills the surrounding negative space; two supporting summaries stagger once | No | No |
| 08 | What shapes the output | Inputs → Resolve → Write pinned trace, followed by five capability story chapters with a pinned category spine | Active story follows down/up scroll; compact output rows remain stable | Yes, desktop only; two bounded scenes | No |
| 09 | UI primitives | The full-width textured section and six-piece bento enter as one composition | 55–70ms tile stagger; Button press/settle, Card layer assembly, Input focus-border preview, Label/control pairing, Separator center-outward draw, Skeleton two-pass shimmer while visible | No | No |
| 10 | Real CLI recording | Video/player enters as one static media unit | One-time Motion opacity reveal for diffuse Carbon/Antique Brass monitor ambience behind the video column; chapter highlight follows actual video time | No | No |
| 11 | Validated output and reliability | Four grouped execution moments reveal as one factual composition | Static full-bleed micro-speckle grain and diffuse tonal falloff; conditional gates and three recovery scenarios reveal in reading order; static promotion rule closes the section | No | No |
| 12 | Final CTA | Two headline lines, the official npm package lockup and shell panel reveal in sequence; command glyphs settle by token | Six framework faces assemble with staggered anchor points and circular traces; clipboard transfer is sequenced as selection → payload flight → clipboard draw/check | No | Yes, spring-smoothed vertical artwork drift of ±14px only; no movement on command or copy content |
| 13 | Footer | One coordinated viewport-triggered closing reveal | Footer-only architectural linework draws; brand, navigation groups, divider and metadata settle in sequence. All motion stops when the scene completes. | No | No |

**Rhythm check:** do not allow three consecutive sections to use the same entrance direction, same layout split and same motion trigger. Still sections are intentional pauses between animated scenes.

---

## 4. Section-by-section implementation specification

### 4.1 Header and navigation — stable anchor

**Purpose:** keep navigation available without making the header feel like a floating app toolbar.

- Keep the existing sticky position and 68px header geometry.
- At the top of the page, use the transparent or page-matched surface already specified by the brand tokens.
- After the header crosses its scroll threshold, transition only the background tint, bottom border and shadow. Do not animate header height, logo size or nav position.
- The mobile menu should enter with a short opacity + 6px vertical movement. On close, return focus to the menu trigger and preserve focus order.
- Keep the theme control's stable first-paint icon and existing `next-themes` ownership. Theme switching is not part of scroll motion.

**Pass conditions:** header never jumps, anchor targets are not hidden below it, mobile menu is keyboard operable, and the scroll-state change does not cause text reflow.

### 4.2 Hero — a self-running CLI recording

**Purpose:** make the terminal feel like a continuous, believable CLI session rather than a sequence of independently animated text fragments.

**Opening composition**
- Preserve the asymmetric copy + large terminal composition. The terminal remains the largest visual object.
- Beat 1: eyebrow and headline enter together. Beat 2: supporting copy and actions follow. Beat 3: terminal enters as a separate, settled surface.
- The terminal playback begins once when its viewport first enters the reading area. Returning to the hero does not restart, rewind or scrub the session.
- Do not place a photograph, abstract artifact, Three.js canvas or parallax object behind the terminal.

**Playback sequence**
1. Start with a quiet shell prompt and a short pause.
2. Reveal `npx nextjs-master-setup@latest` left-to-right on one stable baseline. Reserve the complete command's inline width before revealing it, so neither the terminal nor its surrounding layout shifts.
3. Present the project name and setup questions as terminal prompts. Show actual option rows for project type, language, package manager, styling, code quality and React Compiler.
4. Move one terminal selection marker between options with a restrained spring settle. Confirm the chosen value, then keep it visible in the transcript.
5. Present the foundation and optional integrations in the CLI’s real Yes/No prompt order: React Compiler, Motion, Lenis, theme, state/data tools, form tools, icon choices, shadcn utilities and Navbar. Move the selector between Yes and No, confirm each value, then show Landing sections as a multi-select list with Hero, Features and CTA checked.
6. Group architecture generation, package installation and validation into short output batches. Avoid one React update per output line and do not invent percentage progress.
7. Type `cd my-next-app` and `npm run dev`, then show the Next.js ready output. Hold the completed session briefly before a quiet replay handoff.

**Motion implementation**
- Drive typed text with a Motion value and a clipping reveal. Do not update React state once per character.
- Insert each active command or answer into transcript history once. Keep its keyed row mounted while it types and when it becomes confirmed static text; do not remove an animated row and replace it with a second line component.
- Keep the command text on a fixed monospace baseline with its full text width reserved. The caret follows the reveal position; it does not rise, scale, blur or spring between glyphs.
- Use a separate Motion selector for option movement. Keep output-line reveals grouped and short; animate opacity only so line heights never shift as output appears.
- The terminal viewport retains a fixed height. Page scroll never changes playback time, active option or selection state.

**Scroll ownership**
- A single Motion spring follows the terminal's latest content height. Retarget it when a new command, question/selection or output group is appended instead of restarting native smooth-scroll animations.
- Keep the transcript row mounted during typing, so the next line is appended below it without a replacement/remount jump. Let the spring carry the viewport to the new reading position.
- Do not write `scrollTop` during text reveal, selector movement or every React render. The spring is the only automatic scroll writer.
- When a visitor scrolls manually inside the terminal, stop following and synchronize the spring to the visitor's position. Resume only when they return near the bottom.
- Page scrolling down or up must not pause, accelerate, rewind, restart or scrub the self-running session.

**Timing and finish**
- Target a complete playback of roughly 20–22 seconds, including the individual Yes/No prompts, section multi-select and final ready-state hold.
- Typing uses a consistent natural pace with slightly longer pauses at command boundaries; option movement settles in approximately 170–220ms.
- Repeated playback may restart only after the completed state has remained visible. The handoff should be brief and quiet, never a sudden content jump.

**Reduced motion**
- Render the complete, confirmed transcript immediately. Do not start timers, typing, selector movement, animated output reveals or automatic scrolling.
- Preserve all questions, selected/unselected choices, commands and final validation output as readable text.

**Pass conditions**
- No character-by-character React state updates and no visible typing jitter.
- Text stays on one baseline and the caret tracks the reveal without changing line layout.
- Option selection is visibly distinct from text typing and settles smoothly on the chosen row.
- Terminal auto-scroll occurs at interaction/output checkpoints only; manual scrolling is respected.
- Page scroll never changes session timing or choice state.
- The terminal remains readable in both themes and at mobile widths, with no horizontal page overflow.

### 4.3 npm trust strip — deliberate stillness

**Purpose:** create a visual pause after the hero and establish package credibility.

- Remove the entrance animation if it makes this strip feel like another card entering the page.
- Keep the npm mark, package/version, seven-day download value and destination in one quiet row.
- Use border and surface tone—not movement—to separate it from the hero and next section.

**Pass conditions:** values remain readable when data is unavailable; no count-up animation; mobile wraps naturally without truncating the package name.

### 4.4 The work before the work — continuous automatic setup sequence

**Purpose:** make the four repetitive setup chores feel like a connected cycle the product can take off the developer's plate.

**Composition**
- Keep the section heading and explanatory copy on the left.
- The four stages form one connected horizontal rail on desktop and one vertical rail on mobile. Do not wrap each stage in a separate card.
- Use a real development-environment photograph: source files, a code editor and Git branch history. It directly communicates the work being described; do not use notebook/pen or generic desk photography.
- The image is a visible right-side scene, not a barely visible decorative wash. Use a gradient only where copy needs protection. Keep the four step labels and marker foreground clear.

**Primary motion: autonomous four-step loop**
- Start the sequence when the flow first enters the viewport. This first-entry check is only a start trigger; it must not determine progress.
- After starting, the animation runs continuously and repeats without requiring scroll movement. Scrolling down, scrolling up or leaving the section must not change its phase.
- Animate one shared Motion value from 0 to 1 over **10.4 seconds** with linear timing and infinite repetition.
- Divide the line into four equal phase ranges. The active stage changes at 25%, 50%, 75% and the loop boundary. Update React state only when the active index crosses one of those four boundaries.
- Fill the connector horizontally on desktop and vertically on mobile. Fade its opacity at the loop boundary so the reset from 100% to 0% is not visible as a flash or backward sweep.
- While a step is active, its icon plays its AnimateIcons animation and its brass perimeter traces once. When the next step activates, stop the previous icon and activate the next. Hover and keyboard focus may replay the focused icon, but must not fight the current auto-active state.
- On loop restart, step 01 becomes active again and the same four-stage sequence repeats. Do not convert numbers to checkmarks; this is an explanatory cycle, not task completion.

**Timing and interaction**
- One full cycle: 10.4 seconds (about 2.6 seconds per stage).
- Do not add a second timer, setInterval, scrollYProgress or per-frame React state updates.
- Keep the loop running after first entry; do not restart it when the visitor re-enters the section.
- If the component unmounts, stop the Motion controls and clean up the icon controller.

**Supporting visual**
- Keep the contextual IDE/Git image fixed in place. No scroll parallax on this section.
- Light theme: preserve image detail and neutralize strong screen color toward grayscale; use an ivory gradient at the text edge, not a global opacity reduction.
- Dark theme: keep the photo legible with restrained brightness/contrast tuning. Do not fade the image to a dim ghost.
- On mobile, use a deliberately selected crop at the upper/right edge; keep the headline and flow labels on a solid enough scrim.

**Reduced motion**
- Disable the autonomous loop and all automatic icon/marker playback.
- Show the four-step connector and every stage in a stable, complete reading layout, with no active-step claim or completion checkmarks.
- Hover/focus remains keyboard accessible but must not autoplay when reduced motion is requested.

**Meaning rule:** this is an illustrative repeating sequence of common setup chores. It is not a task tracker and does not represent the visitor's actual work.

**Pass conditions**
- The connector starts after first viewport entry and continues changing even when the page is not scrolling.
- Scrolling upward/downward does not speed, pause, rewind or scrub the sequence.
- Each stage receives an approximately equal active interval and the cycle returns to step 01 without a visible flash.
- The active icon and outline respond in the correct order on every cycle.
- The mobile connector runs vertically with the same phase order.
- Reduced motion renders the full static sequence and performs no automatic animation.
- No completion checkmarks appear.

### 4.5 Two approaches — imagery behind a frosted information plane

**Purpose:** communicate the difference between manual setup and choice-first generation while allowing the visual material to remain present behind the copy without competing with it.

**Layer order (back to front)**
1. Section surface: a quiet warm/neutral base with a small radial light field.
2. Full comparison visual: the manual file/configuration collage or the structured geometric facade fills the complete article, including the area behind the information plane.
3. Frosted information plane: inset from the article edge with a 72–78% theme-raised surface mix, 24px backdrop blur, restrained saturation, fine border and a small brass top-edge accent. Keep radius at 4px.
4. Content: eyebrow, title, explanation and all six ordered steps remain on the frosted plane. Foreground text uses theme tokens and never relies on the image for contrast.

**Visual distinction**
- Manual side: an original dark file/configuration collage. Use offset file outlines, code-window fragments, diff-like line groups and a few restrained brass details. It represents fragmented setup work; it is not a screenshot.
- Choice-first side: one high-contrast Unsplash geometric architectural facade. Its repeated concrete modules are a visual metaphor for consistent structure.
- Keep the image/pattern visible around the glass edge and softly visible through the blurred surface. It must not become a noisy wallpaper or obscure reading.
- Do not add separate image captions, large badges or another card grid.

**Scroll motion**
- Each article enters once when it reaches approximately 18% viewport visibility.
- Manual visual reveals from left to right; structured visual reveals from right to left. The clip reveal lasts 740ms and settles once.
- The frosted plane lifts 16px into position after the reveal begins, with a 120ms delay.
- The six ordered rows stagger at 55ms. Do not animate individual words.
- Use native document scroll with `whileInView` / Intersection Observer. No scroll-scrubbed comparison imagery, sticky panel, parallax or automatic replay on scroll reversal.

**Responsive**
- Keep the two sides side-by-side only while each retains readable line lengths.
- At mobile, stack manual before choice-first. The visual remains full-bleed behind its glass plane; use a slightly tighter 8px article inset and 16px panel padding.
- Keep the image and glass plane inside the article. Nothing may spill horizontally or collide with the adjacent comparison.
- For reduced motion, show the complete visual and glass plane immediately, with no clip reveal, lift or stagger.

**Pass conditions**
- The photo/pattern is visibly present behind the frosted content plane, not only in a narrow strip above it.
- Glass surface remains translucent while the 24px blur and theme-aware fill keep every heading, description and step row readable in light and dark themes.
- Manual side reads as fragmented setup; structured side reads as coherent repeated architecture.
- The two visual reveals originate from opposite edges and run once only.
- Down-scroll and up-scroll do not scrub, reverse or replay the reveal.
- 4px radius and fine borders remain consistent; mobile ordering is manual then choice-first with no horizontal overflow.

### 4.6 Behind the generator — the one sticky narrative scene

**Purpose:** explain Define → Generate in staging → Validate and promote as a scroll narrative rather than another static three-column row.

This is the first of two pinned explanatory scenes. It keeps a concise phase index visible while the visitor reads the three longer phase descriptions; the second is the Inputs → Resolve → Write scene in §4.8.

**Desktop composition (≥ 1024px)**
- Put the section header first.
- Below it, use a two-column layout: a compact phase rail on the left and three narrative phase blocks on the right.
- The left rail contains the three numbered/icon markers, a connected vertical line and the current phase label.
- Set the rail to `position: sticky` with `top: calc(var(--header-height, 68px) + 24px)`; align it to the start of the grid. It stays visible while the three phase blocks pass.
- The right column has enough vertical room for three distinct reading moments. Give each phase block clear spacing and one short explanation, not a large bordered card.
- Keep the existing vector artwork behind the section content as a low-opacity layer, if it adds depth after the sticky rail is present. Reduce its movement to 8–10px.

**Scroll behavior**
- The current phase is determined by the phase block entering a central reading zone (for example, an Intersection Observer root margin near `-38% 0px -42% 0px`). Use `useInView` or an equivalent observer. Do not poll scroll position in React.
- The rail's active marker updates when the relevant right-side phase enters the reading zone.
- Connector fill and the visited marker state follow the reader's direction. Scrolling upward must restore the earlier phase correctly.
- A visited phase may transition from number to check only as a *reading-sequence cue*. It must be visually clear that this is a walkthrough of the generator, not a live execution result. Keep the section label “Illustrative overview”.
- The active icon animates once on phase entry. Hover/focus can replay it. Do not leave it in an endless spin or loop.
- Do not auto-advance with `setInterval` or a timer. Scroll is the source of truth for the active narrative phase.

**Sticky safety**
- Do not put `overflow: hidden`, `overflow: auto` or a transform on an ancestor that changes the sticky containing block. The current section-level `overflow-hidden` must be removed or replaced with a clipping strategy that does not create a scrolling ancestor (for example, isolate the artwork in an absolute clipped child).
- Do not apply a transform to the sticky rail or its ancestors.
- Give the section enough height for all three narrative blocks; sticky must release naturally at the section end.
- Do not use CSS scroll snapping.

**Tablet and mobile (< 1024px)**
- Turn sticky off. Move the rail into normal flow above or beside the phase content.
- Keep all three phase blocks in reading order. Active phase may change as a block enters view, but there is no pinned panel.
- Keep the connector adjacent to the markers and prevent it from colliding with text.
- Do not force three columns at 768px if labels become cramped.

**Pass conditions:** sticky rail remains within its section, releases at the section end, never covers the header, active phase follows down-scroll and up-scroll, and no sticky behavior remains on mobile or reduced motion.

### 4.7 Real configurations — one restrained output workspace

**Purpose:** prove that the generator supports meaningfully different project shapes while keeping a long evidence section compact and easy to scan.

**Composition**
- Reveal the section heading and its one-sentence introduction as one group.
- Use one unified workspace: Landing Page summary and representative file tree form the dominant desktop row; Website and Dashboard occupy a shallow two-column supporting band below.
- Do not add interactive selectors, tabs, filters, carousels or wizard behavior.
- The Landing Page summary retains its concise project explanation, one inline language/styling/quality row and the exact selected options. The tree remains the primary output evidence.
- Supporting examples remain editorial summaries, not duplicate cards. Preserve the factual pages/features, stack metadata and representative paths while removing repeated prose and repeated metadata grids.

**Motion**
- Reveal the outer workspace as one composition with a short, restrained entrance.
- Reveal the file-tree frame first, then directory groups and their rows in a short, bounded stagger. It is a static versioned snapshot; never animate rows as though the CLI is generating them.
- Reveal the Website and Dashboard summaries together with a small stagger when the supporting band enters view.
- Do not use typewriter motion, scroll-scrub, parallax, sticky content, automatic selection changes or animated counts.

**Background and layering**
- Use a plain, theme-aware section surface with no decorative diagonal lines, repeating grid, radial field, stock image or replacement artwork.
- The real file hierarchy is the only branching visual. Do not add background linework behind the copy or tree.
- Use one outer workspace surface and restrained internal dividers. Avoid nested cards and frosted/translucent layers.

**Responsive and reduced motion**
- Desktop keeps the asymmetrical summary/tree row and two-column supporting band.
- Tablet stacks the primary summary above the tree; supporting summaries may remain side by side only when readable.
- Mobile uses one natural column in reading order. No fixed-height tree pane, horizontal overflow or nested scroll region.
- Under reduced motion, show the complete static workspace immediately.

**Pass conditions:** the Landing Page tree is the dominant evidence; Website and Dashboard remain visible without repeating long copy; the section is materially shorter and easier to scan; no decorative background competes with the real output; every displayed fact and path matches the versioned example data.

### 4.8 What shapes the output — the decision path and capability reading scene

**Purpose:** show how a small set of project decisions becomes a specific generated foundation. The section combines the Inputs → Resolve → Write explanation, concrete cause/effect examples and the complete five-chapter capability catalogue. It is explanatory product evidence, not a second wizard or a simulated CLI run.

#### Overall composition and content hierarchy

1. **Editorial introduction.** Keep the section on the normal theme-aware page surface. Use one clear heading and a concise explanation of the relationship between project choices, dependencies, providers, configuration and generated files. Do not place a photograph, grid, radial field, texture, diagonal linework or other artwork behind this introduction.
2. **Inputs → Resolve → Write.** Retain one compact three-column editorial sequence immediately below the introduction. This is a non-sticky explanatory sequence, not a second progress rail. Each stage receives a persistent number and label, a meaningful title, a short explanatory paragraph and a compact set of factual detail rows. Use one shared top/bottom boundary and quiet column dividers; do not create three separate cards.
3. **Concrete consequences.** Follow the three stages with a concise choice-to-output ledger. Keep it as paired rows rather than another card grid. It must demonstrate both inclusion and omission, and use exact source-backed package/file/validation details.
4. **Capability catalogue.** Introduce the five capability chapters with the total number of groups and choices. Then use the two-column reading scene below: a transparent left progress rail and one right reading scene with a shared chapter image layer behind the scrolling content panels.

#### Inputs → Resolve → Write sequence

- **01 — Inputs:** explain the supported project type, JavaScript/TypeScript choice, Tailwind CSS v4/Global CSS choice and selected capabilities. Make clear that only selected capabilities become part of the project.
- **02 — Resolve:** explain required versus optional packages, conditional package relationships, and the provider/configuration wiring required by the selected foundation. Describe omission as an intentional outcome, not a missing feature.
- **03 — Write:** explain that the generator writes language-matched source extensions, the selected routes/components and integration files, plus the provider/configuration wiring. Mention checks only where the selected path actually enables them.
- Detail rows should use readable body text and clearly labelled technical metadata. Do not force the whole explanation into one oversized viewport card or reduce core copy to tiny annotation text.
- Desktop: three equal editorial columns with a simple shared sequence cue. Tablet: retain the three columns only while each column can keep readable line lengths; otherwise stack them in order. Mobile: stack all three stages vertically with their numbers and labels.
- Reveal the stage group once as it enters view. Draw the shared sequence cue once, then reveal each stage in reading order with a short stagger. The cue is explanatory decoration only; it must not look like a live task tracker.

#### Concrete cause/effect examples

Use four source-backed examples, expressed as a simple two-column ledger (**decision** → **generated consequence**) with four separated rows:

- **Motion selected / omitted:** selected adds the Motion dependency and its integration files; omitted leaves out the dependency and Motion-specific integration.
- **JavaScript / TypeScript:** show the matching `.js/.jsx` or `.ts/.tsx` source extensions; show `tsc --noEmit` only for the TypeScript path.
- **React Hook Form + Zod:** show that the resolver integration is conditional on both capabilities being selected; Zod can remain selected independently.
- **Tailwind CSS v4 / Global CSS:** show the different styling path and the Tailwind-only shadcn/ui eligibility. Global CSS must not be described as generating the Tailwind or shadcn path.

Keep the examples static and clearly illustrative. Do not add editable fields, option chips, tabs, checkboxes, toggles, category filters or another wizard. Keep package names and output paths selectable/copyable as ordinary text; do not animate them as though they are being written.

#### Five-chapter capability catalogue

**Content source:** `src/sections/capabilities/capabilities.data.js`. Preserve all five categories, all 17 option records, their complete descriptions, effect labels and generated-output values. Do not trim the detail to make the composition fit.

| Chapter | Category | Choices | Chapter meaning |
|---|---|---:|---|
| 01 | Build / Foundation | 5 | The project language, styling path and code-quality/tooling foundation. |
| 02 | State & data | 3 | Client-state and server-data tools, kept distinct but able to work together. |
| 03 | Experience | 3 | Motion, scrolling and theme behavior as optional experience layers. |
| 04 | Forms | 2 | Form state and schema validation, including the conditional resolver relationship. |
| 05 | UI | 4 | Component primitives, icon collections and class-name utilities with their styling-path conditions. |

Each chapter panel must contain:
- A factual chapter number, category label and choice count.
- A category-specific title and the existing category summary, without replacing the summary with generic marketing copy.
- Every option as a readable row. The option name and full explanation sit on the left; its effect label and exact generated output sit on the right when width allows.
- Package names and file paths in a restrained monospace treatment. Long output values wrap safely and never widen the grid.
- No extra interactive selection state. The panel is an index of what the generator supports, not a selector.

#### Layering and image treatment

- The section base stays a quiet, theme-aware Paper/Carbon page surface. Do not add a separate dark band, gradient wallpaper, repeating grid, coordinate field, diagonal gradient, random geometric shapes or full-width photo.
- The left chapter rail remains transparent and image-free. It is a reading guide, not a panel/card.
- The right side contains **one shared image viewport**. The five existing semantically matched chapter photographs remain layered in this viewport; only the active category image is visible. The image viewport stays behind the chapter panels and releases at the end of the capability reading scene.
- Keep the image behind the right-side content rather than placing a separate image column beside it or duplicating an image in every chapter. The photo should be visible around the panel edges and only faintly through the frosted surface; never put copy directly on the raw photograph.
- Use approximately 92% raised-surface opacity in light mode and 95% in dark mode, with a restrained 20–24px backdrop blur, fine theme-aware border and 3–4px radius. The content must remain fully readable in both themes.
- Keep the photo grading calm and subject-preserving: muted saturation, restrained warmth and a soft neutral tonal scrim. Remove the current diagonal 135-degree overlay treatment; use a neutral tint/vignette only if the selected photo needs it.
- Do not add a new decorative asset. Retain the existing matched subjects and URLs: concrete/build foundation, network patch panel/state, flowing white form/experience, clipboard/forms and physical interface control/UI. Confirm each URL resolves before implementation; do not substitute unrelated stock imagery.

#### Progress and active chapter behavior

- Keep a vertical five-step rail on the left, with readable category labels and choice counts wherever the viewport allows. Use square numbered markers; do not change the number into a checkmark.
- The active marker receives one clockwise 360-degree Antique Brass rectangular border trace. The chapter number remains visible throughout. Do not add a fill sweep, halo, circular ring or second competing border.
- Completed and upcoming markers stay quiet. The narrow connector is split into four segments between the markers; it never crosses through marker faces. Its fill follows the capability-scene scroll progress and reverses naturally on upward scroll.
- Use one Intersection Observer around the central reading zone to update the active chapter in both directions. React state changes only when the active chapter ID changes; do not set React state on every scroll frame.
- The active chapter drives the rail state, image layer and image index together. Do not create separate observers or independently derived active states for those elements.
- Use section-scoped Motion values for the connector. Keep the chapter marker trace a one-pass Motion path-length animation on active-state entry.
- The image crossfade runs for approximately 580–650ms with opacity and a restrained 1.025 → 1 scale settle. Do not use horizontal movement, parallax, cursor tracking or continuous animation.
- Reveal each chapter panel once with a small opacity/vertical entrance. Keep all text fully opaque and readable; do not bind text opacity to scroll progress. If option rows receive a stagger, keep it short and bounded so the catalogue does not feel like a long animated checklist.

#### Responsive and sticky behavior

- **Desktop (≥ 1200px, viewport height ≥ 700px):** two columns only. The left progress rail is sticky below the site header. The right shared image viewport is sticky behind the normal-flow chapter panels. Both release naturally at the end of the capability scene.
- **Tablet (768–1199px):** keep the vertical labelled rail and right reading scene. Reduce the available rail/stage dimensions and keep the glass surface more opaque. Sticky behavior may remain only when the header, rail and stage fit without collision; release it on short viewports. Do not turn the rail into a horizontal carousel.
- **Mobile (< 768px):** keep a narrow vertical marker rail beside the normal-flow chapter panels. The chapter title and category label remain visible in the panel even when the rail's duplicate label is visually hidden. Use a shorter shared image viewport behind the panel and a stronger opaque surface; keep the content in one readable column.
- **Short viewport:** release sticky positioning when the available height cannot safely fit beneath the header. No nested scroll region, clipped chapter copy or fixed-height text panel.
- At every width, use `minmax(0, ...)` tracks, `min-w-0` on nested content and safe word wrapping for package paths. Do not use a 100vw breakout or negative horizontal offset.

#### Motion order and reveal choreography

1. The heading and supporting introduction reveal as one editorial group.
2. The three stage columns reveal in reading order, with the shared cue drawing once.
3. The consequence ledger enters as one group; its four rows reveal with a restrained short stagger.
4. The capability heading/counts reveal before the reading scene begins.
5. The vertical progress connector follows the chapter reading progress; the active marker draws its perimeter once.
6. The chapter panel reveals once. The shared photo crossfades to the semantic active chapter and settles subtly.
7. The footer note and “Explore the wizard” destination reveal last, without another large motion effect.

Do not add a timer, auto-advance, scroll snapping, fake build state, success color, percentage counter, typewriter effect, autoplay or animated package-install sequence. Motion is there to clarify reading order and chapter context, not to impersonate generator execution.

#### Implementation constraints

- Use the existing `motion/react` dependency and `useReducedMotion`; do not add an animation library.
- Move all section-specific `.capability-library*` styling out of `src/app/globals.css` and into Tailwind CSS v4 utilities in the JSX components. Keep `globals.css` for shared tokens and genuinely global rules only.
- Keep semantic data in the existing capabilities data module. Do not duplicate the 17 records inside presentation components or create a second source of truth.
- Keep the image URLs and crop positions explicit. Do not construct image URLs dynamically.
- Preserve the `#explore-wizard` destination and all existing navigation behavior.

#### Reduced motion and accessibility

- Under reduced motion, render the complete stage sequence, all four consequence rows and all 17 capability records immediately.
- Disable scroll-linked marker drawing, image scale/crossfade and entrance movement. Use static active-state styling and a static connector; no information may depend on motion.
- Keep all chapter names and counts accessible even when the narrow mobile rail visually hides duplicate labels.
- Background images remain decorative with empty alt text; the image caption/index and every factual detail remain in normal document content.
- Preserve heading order, visible focus treatment, sufficient contrast and keyboard navigation to the existing CTA link.

#### Pass conditions

- Inputs → Resolve → Write reads as one compact three-part explanation, not three disconnected cards or another sticky rail.
- The four consequence examples make the actual selected/omitted output differences clear.
- The capability index contains all 17 full option records across the five correct categories.
- The left rail remains readable and aligned; the active state follows both downward and upward scrolling.
- The shared image remains visibly behind the right-side frosted panel, changes with the active chapter and never competes with the copy.
- Desktop/tablet/mobile do not overflow horizontally or trap content behind sticky layers.
- Light, dark and reduced-motion states show the same information with appropriate contrast.
- The section contains no decorative grid, diagonal linework, random background shapes, parallax, fake execution or second configurator.

**Implementation status — 15 December 2026**

The revised section is implemented in `src/sections/what-shapes-output/what-shapes-output-section.js`.

- The Inputs → Resolve → Write explanation is a richer three-stage editorial sequence, followed by four static source-backed consequence mappings.
- All five capability groups and 17 options continue to come from `src/sections/capabilities/capabilities.data.js`; names, summaries, details, effect labels and generated output values are preserved.
- The capability scene uses a transparent left chapter rail and one shared right-side image viewport behind normal-flow frosted content panels. The active chapter drives the rail marker, connector, image crossfade and image label.
- The stage, ledger, chapter panels, image treatment, rail and responsive layout use Tailwind CSS v4 utilities in JSX. The section-specific `.capability-library*` rules have been removed from `src/app/globals.css`.
- The existing five subject-matched external image URLs and crop positions remain in use; no new artwork or stock image was added.
- The current source was checked for removal of section-specific CSS selectors, preservation of all 17 capability records, semantic list structure, responsive Tailwind composition and reduced-motion handling.

**Runtime verification remains outstanding:** no local repository checkout/build was available during this pass, and the previously noted Vercel free-tier deployment API limit may still block a preview build. Do not treat source inspection as a successful production build.

### 4.9 UI primitives — full-width animated bento specimen sheet

**Purpose:** make the six supported shadcn primitives feel tangible and crafted while keeping the section explanatory rather than turning it into a second setup wizard.

- The section-level texture is full-bleed from viewport edge to viewport edge. It is a static, product-owned architectural-paper SVG/CSS layer behind the centered content container; it does not move with scroll.
- The six previews use one asymmetrical bento composition, not six equal cards and not a two-column configuration rail. Keep the Card specimen as the anchor tile, then arrange Button, Input, Separator, Label and Skeleton in the supporting cells.
- Reveal the section as one composition with a 55–70ms tile stagger. Keep each specimen's animation inside its own preview bounds.
- Button: one subtle press-and-release settle on entry; its affordance may nudge on hover/focus. Never simulate a save or completed action.
- Card: assemble its actual header/content/footer layers with a short stagger. Do not simulate a data request.
- Input: show a single focus-border treatment once, without auto-typing or forcing keyboard focus.
- Label: reveal the semantic label and its associated field as a pair; do not use a floating-label effect that is not part of the supported primitive.
- Separator: draw the divider from its centre toward both ends once.
- Skeleton: sweep one restrained highlight across the placeholder surfaces twice while the specimen is in view, then stop. Do not leave a repeated shimmer running off-screen.
- Keep the technical truth in a slim eligibility line and compact footer: Tailwind CSS v4 only, optional selection, Button + Card initially selected, shared files/dependencies and conditional Button/Separator packages.
- No tab inspector, sticky panel, parallax, scroll-scrub, fake success state or continuous card loops.

**Reduced motion:** show every specimen fully formed; remove all entrance and component animations; render Skeleton as a static placeholder. Content must not wait for Motion or hydration.

**Pass conditions:** the background texture spans the full viewport while copy and previews remain aligned to the page container; desktop bento hierarchy is deliberate; tablet resolves to two columns; mobile stacks in reading order; every primitive remains recognizable without animation; no clipping or horizontal overflow; both themes preserve contrast.

### 4.10 Real CLI recording — respect the media

- The real recording remains the only source of claims about an actual run.
- Do not autoplay and do not add a mock terminal overlay, fake playback timeline or scroll-scrubbed video.
- The terminal-coordinate grid and diagonal brass trace have been removed and replaced with a static **cinematic monitor ambience**: one broad, diffuse Antique Brass bloom behind the video column, a much weaker warm-graphite haze near the lower edge, and a soft Carbon vignette toward the viewport edges.
- Keep the falloff wide and indistinct. No visible ring, beam, streak, lens flare, grid, scanline, coordinate field, geometric shape or simulated terminal UI. The video remains the only terminal visual.
- The glow stays behind the media frame and fades before the chapter rail; never tint, obscure or overlay the actual video pixels.
- Use the Carbon/Ink base and restrained warm graphite / Antique Brass only. No saturated cyan/blue, purple, neon, green or pink.
- The gradients are built with Tailwind CSS v4 utilities in JSX. The proof-specific `.proof-terminal-art` rule is removed from `globals.css`; the shared `.brand-dark-section` token scope remains.
- The background stays static after a one-time Motion opacity reveal with the video composition. No parallax, cursor tracking, scroll-scrub or looping glow. Reduced motion renders it immediately.
- On tablet/mobile, move the light pool behind the upper/central video area and lower its strength before the chapter list begins.
- Reveal the video and chapter rail together as one media composition. If this entrance makes the recording feel delayed, remove it entirely.
- The active chapter follows the actual video `currentTime`; it is media navigation, not task progress.
- Keep one video instance, 16:9, poster-first, native controls and `preload="none"`.

**Implementation status — 15 December 2026:** The JSX now owns the ambient radial layers and one-time Motion opacity reveal. No proof-specific background selector remains in `globals.css`; video and chapter behavior are unchanged.

**Pass conditions:** no video load/play caused by scrolling; chapter selection seeks to the supplied timestamp; native controls work; only the current chapter is highlighted; the ambient field adds depth without competing with the recording.

### 4.11 Validated output and reliability — restrained factual choreography

**Purpose:** explain the actual validation boundary and recovery behavior without implying that a CLI run is taking place in the browser.

**Composition**
- Keep the heading as an independent editorial introduction.
- Use one unified workspace with four grouped execution moments across the top.
- The second row contains two editorial columns: conditional validation gates and the three recovery scenarios.
- Finish with a full-width promotion rule: the staged project moves to the requested destination only after every applicable check succeeds.
- No separate cards for every process step, no dashboard grid and no decorative process artwork.

**Motion**
- The heading reveals once with a restrained opacity and 6px movement.
- Reveal the outer workspace as one composition. Stagger the four execution moments by 45–60ms. Hovering anywhere on an execution moment triggers its matching AnimateIcons path-level interaction through `useIconHover`; icons do not autoplay on reveal and remain disabled for reduced motion.
- Reveal conditional-gate and recovery rows in reading order with 4–6px movement and short opacity transitions.
- Keep the promotion rule static or reveal it with the workspace; do not animate it as a success state.
- No connector draw, progress fill, spinner, shimmer, fake green check, percentage, terminal typewriter, scroll-scrub or automatic running/passed state.

**Background and layering**
- Use the implemented product-owned `public/brand/artwork/validation-paper-grain.svg` as a full-bleed seamless micro-speckle paper texture. Its committed 480×480 tile contains only irregular, naturally distributed low-contrast speckles; no directional scratches, strokes, paths, grid, geometry, topographic contours or straight lines.
- Layer one very soft, off-centre radial light falloff behind the workspace: Antique Brass at 4–6% peak strength in light mode and Pale Brass at 2–4% in dark mode. No visible ellipse edge, hard stop, radial rings or spotlight effect.
- The paper texture and radial falloff are static, pointer-inert background layers; neither moves with scroll nor changes with active content. Keep the outer workspace opaque so texture remains in the surrounding negative space instead of showing through text.
- The implementation removes `validation-blueprint-art`, `validation-blueprint-scene` and the topographic contour layer from this section. No diagonal, vertical or repeating horizontal linework remains.
- Use a plain theme-aware Paper/Carbon base and one outer workspace surface with subtle internal separators.
- Implement the asset background URL, repeat size, opacity, radial background utility, positioning and responsive treatment with Tailwind CSS v4 utilities in JSX. Remove validation-specific rules from `globals.css`; use Motion only for the bounded DOM reveal behavior.

**Responsive and reduced motion**
- Desktop: four execution moments in one row; gates and recovery in two columns below.
- Tablet: execution moments become a 2×2 layout; gates and recovery stack when text width is constrained.
- Mobile: execution moments become one ordered vertical sequence. Keep all gate conditions and recovery details visible without hover or nested scrolling.
- Reduced motion shows the entire composition immediately with no stagger or movement.

**Pass conditions**
- The preflight/destination check, staging, generation, dependency verification, integrity checks, always-on build, conditional checks and final promotion rule are all represented accurately.
- Always-on and conditional checks are visually distinct.
- Validation failure, interruption and failed final move communicate three different outcomes.
- The only background texture is the static fine-grain tile plus the soft radial falloff; no diagonal, vertical, horizontal, contour or grid linework remains.
- No motion suggests a live build or a guaranteed cleanup.
- The entire section is readable in light/dark themes and at desktop, tablet and mobile widths.

### 4.12 Final CTA — kinetic command scene

**Status: implemented on `feature/abstract-brass-brand-identity`.** The CTA uses Tailwind CSS v4 JSX utilities for static styling and Motion for all animated behavior. The final npm package lockup reuses the official `SiNpm` icon; the framework, headline, command tokens and clipboard transfer use sequenced Motion animations. The old CTA artwork selectors have been removed from `globals.css`.

**Purpose:** make the final action feel tangible: visitors see the exact install command assemble, then see a clear, physically legible copy transfer.

- Keep CTA and footer on one continuous Carbon/Ink surface. The footer begins below one fine divider and stays still.
- Use an asymmetric desktop split: editorial message and npm context at left; one substantial shell-command panel at right. Stack in that order on tablet/mobile.
- Build the npm context as one clickable package lockup: the official `SiNpm` mark from `react-icons/si` in npm red (`#CB3837`), `nextjs-master-setup`, optional version and optional last-seven-days downloads. Reuse the already supplied server data and the existing npm URL; do not add a second fetch or statistics card.
- The background uses a Motion SVG interpretation of the existing six-piece `hero-framework.svg` geometry. On first viewport entry, the six faces draw and settle in grouped stagger; six small anchor nodes resolve at their joins, then the inner/outer contours and central circular traces complete the assembly. Keep every part low-contrast and static after the one-time composition.
- Keep the pattern low-opacity and background-only. It runs once, then holds still. A subtle vertical section parallax may remain on the artwork only (target roughly ±14–18px desktop and ±6–8px mobile). Do not add an infinite spin, orbiting particles, looping glow, pointer tracking or a second photo.
- Do not use Three.js/WebGL. This is a flat vector motif; Motion SVG path drawing and HTML transforms are enough. Avoid adding a 3D dependency or managing a WebGL context for an effect that has no real depth requirement.
- The command panel is a real shell-preview composition, not an IDE mockup: restrained terminal chrome, a `bash` label, prompt gutter, the canonical `npx nextjs-master-setup@latest` command, caret and dedicated copy control. Never fabricate command output, installation progress or a successful run.
- On first entry, reveal the window chrome and prompt first. Then animate whitespace-separated command tokens; glyphs enter from slightly above the baseline, sharpen and settle with a short spring stagger. Pause briefly between tokens so the shell command reads in meaningful chunks. This is not a conventional horizontal typewriter.
- The caret follows the insertion point, then rests at the final position and stops blinking after a brief finish cue. The command remains fully readable and selectable after the animation.
- Provide a small accessible replay control in the window chrome. The automatic reveal plays once per page visit; replay restarts only the command reveal and never represents an actual install.
- The copy action is a separate, real interaction. Call the browser clipboard API from the user gesture. Only after it resolves successfully should the Motion timeline:
  1. Press the control in slightly while a warm selection highlight sweeps across the command.
  2. Lift a translucent command duplicate, compress it into a payload strip and send it along a curved SVG trace to the copy control's measured on-screen position.
  3. Only after arrival, draw the clipboard outline and top clip, then draw the confirmation check last.
  4. Hold the copied state briefly and return to ready.
- The original command never moves, disappears or becomes unselectable during copy. The travelling strip is a visual duplicate only. Keep success/failure copy feedback in one polite live region and prevent overlapping copy timelines from repeated activation.
- If clipboard access fails, skip the success timeline and show the manual-selection fallback. Do not display a checkmark or “Copied” state on failure.
- Use Motion's scoped timeline/animation controls and allow cleanup on unmount. Use inline SVG paths for the framework draw and copy-transfer trace.
- **Tailwind CSS v4 + Motion only:** all static section/panel styling (layout, spacing, typography, surfaces, borders, gradients, masks and responsive rules) must use Tailwind utilities directly in JSX. Every animated property and sequence (SVG paths, glyphs, caret, parallax, transfer and icon state) must use Motion. No CTA selectors in `globals.css`, CSS Modules, new stylesheets, `<style>` blocks, custom keyframes, CSS animation declarations or CSS transition declarations. Static gradients may use Tailwind arbitrary-value classes; dynamic SVG and transform values must use Motion props/controls.
- Implemented: removed the old CTA-only `.cta-art-layer` and `.cta-art-layer-mobile` rules from `globals.css`; no replacement custom CSS was added.
- Reduced motion shows the final complete command and static framework immediately. The actual copy action remains available; after the clipboard result, switch the text state without the transfer animation.
- Mobile keeps the command viewport internally scrollable, the copy control fixed at the row edge and the transfer animation within the panel. The page itself must not overflow horizontally. Do not use sticky positioning at short viewport heights.

**Pass conditions:** full command visible/selectable, animated glyphs settle without the typewriter look, the background assembles once and then rests, clipboard transfer is visually clear, success is tied to the real browser result, failure is honest, keyboard/reduced-motion paths are complete, and the footer runs its own separate one-time architectural close before settling.

### 4.13 Footer — an architectural close

**Purpose:** give the page a memorable final composition without introducing another brand mark or repeating the Final CTA artwork.

**Artwork**
- Use `src/sections/footer/footer-architecture-art.js` as a footer-only inline SVG scene. It depicts an asymmetric architectural cutaway made from offset structural planes, open edges, vertical supports, light construction traces and a few anchor nodes.
- Treat this as environmental illustration only. It is not a logo, emblem, monogram, badge, app icon or new brand identity. Keep the shared `Logo` component unchanged.
- Do not reuse `hero-framework.svg`, draw a centered symbol or create a closed symmetrical silhouette.
- The illustration occupies a dedicated open area and never sits behind footer navigation. No external photo, stock artwork, grid wallpaper or CSS background pattern is added.

**Composition**
- Desktop: brand column, Product/Resources/Community navigation and artwork as three aligned zones.
- Tablet: brand + artwork on the first row; navigation uses the row below.
- Mobile: brand first, a shallow full-width artwork crop, two-column navigation, then the metadata row.
- Preserve existing `footer-data.js` link destinations, MIT License details and back-to-top behavior.

**Motion sequence**
1. Trigger once when the footer scene enters the viewport; scrolling does not scrub its progress.
2. Reveal the existing brand block with a restrained opacity/translate settle.
3. Reveal navigation headings, then their link rows in a nested stagger. Do not animate link text character-by-character.
4. Fade the structural planes into place while the open SVG edges draw with Motion path-length animation.
5. Extend one fine divider horizontally, then reveal copyright/license metadata and Back to Top last.
6. Stop completely after the reveal. No parallax, looping, cursor tracking or repeated per-link entrance.

**Interaction and accessibility**
- Links preserve their current destinations, external-link safety and visible keyboard focus.
- Hover/focus feedback is limited to a brass underline and a slight external-arrow nudge. Disable those Motion states for reduced-motion users.
- Reduced motion shows the entire completed artwork and footer content immediately; no line drawing or stagger waits.
- Decorative SVG is `aria-hidden` and never participates in focus or pointer interaction.

**Pass conditions:** the artwork is visibly separate from the logo; navigation is never obscured; the footer reads as one composed close; every link is preserved; the reveal occurs once and then rests; mobile does not overflow.

---

## 5. Image assets and delivery decision

The selected images are all from Pexels photo pages that identify the items as free to use. The Pexels license allows free personal and commercial use, modification and use on websites/apps without mandatory attribution; it prohibits implying endorsement and redistributing unmodified images as stock assets. Keep source links and photographer names in the asset manifest.

### Approved image set

| Asset | Pexels source / creator | Role | Crop and placement | Direct live image |
|---|---|---|---|---|
| `work-before-work.webp` | [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/) | Manual planning atmosphere | Wide crop; right 42–48% of the section; mask heavily toward the text side | [Pexels CDN](https://images.pexels.com/photos/5476052/pexels-photo-5476052.jpeg?auto=compress&cs=tinysrgb&w=1800) |
| `two-approaches-manual.webp` | [Notebook Beside the Iphone on Table — picjumbo.com](https://www.pexels.com/photo/notebook-beside-the-iphone-on-table-196644/) | Conventional approach / UI wireframing | Wide, focus on notebook/wireframe; keep phone as secondary context | [Pexels CDN](https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1600) |
| `two-approaches-structured.webp` | [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/) | Structured approach / repeatable architecture | Wide geometric crop; use grayscale or restrained warm treatment to align with Ink & Brass | [Pexels CDN](https://images.pexels.com/photos/3038740/pexels-photo-3038740.jpeg?auto=compress&cs=tinysrgb&w=1600) |


### Delivery rule for this implementation

1. **Preferred production form:** download each selected photo from its Pexels page, optimize to AVIF/WebP and keep it under `public/images/sections/`. Record retrieval date, original dimensions, optimized dimensions, creator and source page.
2. **Allowed fallback:** where a binary file cannot be transferred into the repository, use the exact Pexels CDN URL above as a live image source. The URL must be kept in the asset manifest, must not be generated from a URL pattern at runtime and must not be replaced by an arbitrary third-party mirror.
3. Use a responsive `img`/Next Image layer with empty alt text and `aria-hidden="true"` because the images are decorative. Prefer lazy loading and async decoding for below-fold images. Use the existing theme-aware gradient mask over each image.
4. Provide a CSS gradient/texture fallback behind the image so network failure does not break section contrast or composition.
5. Never use a photo as the only source of meaning. Step labels, copy, outputs and diagram data stay in the DOM.
6. If a direct CDN image URL fails in browser testing, do not ship a broken image. Retry the source page's Free download link or replace that candidate with another verified Pexels photo and update the manifest.

**Asset scope:** four photographs across three sections. Do not add an image to the npm strip, workflow, project examples, UI primitives, recording, validation, CTA or footer.

---

## 6. Responsive choreography

| Range | Sticky behavior | Parallax | Process and diagram motion | Image treatment |
|---|---|---|---|---|
| ≥ 1280px | Workflow phase rail sticky | Full approved range (10–18px) | Full connector/path reveal | Wide masked composition |
| 1024–1279px | Workflow sticky only if rail plus header fit within viewport; otherwise unpin | Reduce to 8–10px | Keep diagram labels and arrows spacious | Crop tighter; protect text |
| 768–1023px | No sticky; all phases in flow | Disable or keep ≤6px only if smooth | Convert rails/maps into readable stacked layouts | Reduce image to a shallow side/backdrop crop |
| ≤ 767px | No sticky | None | Vertical sequence; no scroll-scrub of complex maps | Top/side crop at low opacity; text on solid surface |

Mobile is not a smaller desktop. The sticky story must become normal content; diagrams must reflow rather than scale down to unreadable sizes.

**Required viewport checks:** 1440, 1280, 1024, 768, 390 and 360 CSS pixels. Also test one tall/narrow viewport and one short desktop viewport because sticky release depends on height.

---

## 7. Implementation architecture and source map

Do not create one generic animation wrapper and apply it to all sections. Use small helpers only for mechanics that are genuinely shared, and keep the choreography in the owning section.

| Concern | Existing source area | Required change |
|---|---|---|
| Global reduced-motion and theme-safe styles | `src/app/globals.css` | Add only the named motion tokens and narrow scene classes; remove conflicting transition/overflow behavior |
| Manual progress | `src/sections/problem/problem-section.js`, `step-flow.js`, `pipeline-connector.js`, `step-node.js` | Autonomous Motion-value loop; four active-stage boundaries; one-shot icon/outline; reduced-motion static state |
| Comparison scenes | `src/sections/comparison/comparison-section.js`, `comparison-card.js` | Opposite-edge image reveal; no generic card rise |
| Sticky workflow | `src/sections/workflow/workflow-section.js`, `workflow-desktop.js`, `workflow-mobile.js`, `workflow-progress.js`, `workflow-step.js` | Replace timed auto-advance with section-scoped active phase observer; add sticky desktop rail; keep mobile flow normal |
| Real configurations | `src/sections/project-examples/project-examples-section.js`, `folder-preview.js` | Staged file-tree composition reveal; preserve static data |
| Output map | `src/sections/what-shapes-output/what-shapes-output-section.js` | Add path reveal and masked model image layer |
| UI primitives | `src/sections/shadcn/shadcn-section.js` | Reveal groups, not every specimen |
| Real recording | `src/sections/proof/proof-section.js`, `chapter-list.js`, shared `CliVideo` | Keep media lifecycle independent of scroll |
| Validation | `src/sections/validation/validation-section.js`, `validation-pipeline.js`, `validation-step.js` | One diagram line reveal; no fake success animation |
| CTA | `src/sections/final-cta/final-cta-section.js`, `command-block.js`, `framework-assembly.js` | Implemented; build/runtime verification remains pending |
| Images | `src/sections/*` + `public/images/sections/` | Use only manifest-approved Pexels URLs or self-hosted assets |

### Sticky workflow implementation notes

- Build the sticky rail and the three phase blocks in one section component so their active state has a single source of truth.
- Prefer one observer per phase block (or a single observer with three refs) to detect the active reading block.
- Use a stable ordered phase ID array; never infer phase order from DOM query results.
- When the active phase changes, update only the rail marker/label and AnimateIcons controller. Do not re-render the entire section for each scroll frame.
- The sticky element must remain in normal flow. Do not use fixed positioning.
- A phase can be considered visited when the reader crosses its end threshold; moving upward must remove later visited states where the narrative has not yet been passed in the current direction.

### Scroll value implementation notes

- Every section-scoped `useScroll` must receive a stable element ref and explicit offsets.
- Progress lines should animate their scale on the axis aligned with the rail, with `transform-origin: top left` for horizontal or `top center` for vertical.
- Do not tie text opacity to scroll progress. Text should remain fully readable.
- Use a clamped Motion transform. Do not allow extrapolated values outside the defined range.
- When using `useMotionValueEvent`, compare the computed active index with the previous active index before calling state setters.
- Clean up observer and icon controller effects on unmount.

---

## 8. Build order and implementation gates

### Phase 0 — Baseline and source audit
- [ ] Confirm the exact branch head and preserve the current working implementation.
- [ ] Review the current component behavior at desktop and mobile before changing the scroll system.
- [ ] Confirm generator snapshot data still matches the CLI source. Do not change product facts during motion work.
- [ ] Record any current section overflow, sticky blockers and scroll event/state updates.
- [ ] Confirm the package/API version for `@animateicons/react` and the supported icon controller methods before wiring one-shot playback.

**Gate:** no code changes until each existing interaction that must be preserved is identified.

### Phase 1 — Asset delivery and composition
- [ ] Create `public/images/sections/` only for assets that are actually downloaded.
- [ ] Use the four approved image source pages and direct CDN links in the manifest.
- [ ] Confirm each image loads at the chosen width and can be cropped without hiding its subject.
- [ ] Add dark/light contrast masks and a CSS fallback.
- [ ] Test lazy loading and prevent layout shift with explicit aspect ratio or dimensions.
- [ ] Keep remote-image handling isolated; no arbitrary URL construction.

**Gate:** every image has a visible purpose, correct license/source record and a no-network fallback.

### Phase 2 — Manual progress and comparison scenes
- [ ] Replace scroll-linked manual progress with a Motion-value loop that runs 0→1 over 10.4 seconds and repeats infinitely after first viewport entry.
- [ ] Confirm scroll position cannot scrub, pause, rewind or advance the four-step sequence.
- [ ] Advance the active step only at the four equal progress boundaries; keep React updates out of the animation frame loop.
- [ ] Play the active icon and draw its marker perimeter once per stage; preserve hover and keyboard-focus playback.
- [ ] Fade the progress trace during reset so the loop wraps without a visible backward sweep.
- [ ] Verify reduced motion shows a static sequence with no active/completed state.
- [ ] Build dedicated visual windows separate from text, with a readable glass information plane overlapping each image edge.
- [ ] Reveal manual and structured windows from opposite edges once on viewport entry.
- [ ] Lift the glass planes after the media reveal and stagger only the six ordered step rows.
- [ ] Remove any text sitting directly on image/pattern layers; keep reduced-motion rendering static.

**Gate:** the four-stage loop repeats independently of scroll and the comparison communicates manual fragmentation versus deliberate structure.

### Phase 3 — Sticky generator narrative
- [ ] Replace the timed auto-advance behavior with scroll-observed active phases.
- [ ] Implement the sticky rail at desktop only.
- [ ] Remove/replace any overflow or transformed ancestor that blocks sticky positioning.
- [ ] Confirm sticky release at the section end and no overlap with the sticky header.
- [ ] Add active phase icon playback and the visited marker transition.
- [ ] Turn sticky behavior off for tablet/mobile and reduced motion.
- [ ] Remove interval/timer logic from the scroll narrative.

**Gate:** sticky behavior is predictable, reversible on upward scroll, bounded by its section and absent on small screens/reduced motion.

### Phase 4 — Output, examples and proof composition
- [ ] Add the output map connector path draw.
- [ ] Add the model image layer and responsive mask.
- [ ] Reveal the main project tree separately from its two supporting outcomes.
- [ ] Group UI primitive reveals instead of animating every specimen.
- [ ] Keep CLI video loading/playback completely independent from scroll.
- [ ] Ensure chapter highlighting comes only from real video state.

**Gate:** no fake generation, install, playback or completion states are introduced.

### Phase 5 — Validation and CTA
- [ ] Reveal the factual pipeline connector without animating nodes into success.
- [ ] Reveal failure/recovery rows as one group.
- [ ] Verify CTA framework drift stays within ±14px and reduced motion fixes it at 0.
- [ ] Confirm the full CTA command remains visible/selectable after the glyph reveal, replay works, and copy confirmation only follows a successful clipboard write.
- [ ] Reveal the footer once: architectural linework, brand and link groups, divider, then metadata. Confirm reduced motion renders the settled state immediately.

**Gate:** factual diagrams cannot be mistaken for real execution; CTA and footer remain one coherent close.

### Phase 6 — Accessibility, performance and QA
- [ ] Test reduced-motion preference at page load and after changing OS preference.
- [ ] Test keyboard focus and touch interaction for every animated icon.
- [ ] Check browser console for hydration and missing image errors.
- [ ] Inspect layout shift and horizontal overflow at all target widths.
- [ ] Check both themes, especially text over image masks and CTA artwork.
- [ ] Verify every sticky scene starts and releases at the correct points.
- [ ] Verify scrolling is native and is not hijacked by animation.
- [ ] Build and run available tests/lint after all changes.
- [ ] Check the exact Vercel preview deployment for the final implementation commit.

**Gate:** all critical checklist items pass before merging the motion implementation.

---

## 9. Motion QA checklist

### Experience and rhythm
- [ ] There is a visible difference between the manual progress scene, sticky generator scene, diagram scene and static editorial sections.
- [ ] No three consecutive sections share the same entrance motion and composition.
- [ ] Motion has a clear relationship to the content and never exists only to fill blank space.
- [ ] There is no scroll-jacking, forced snap, auto-scroll or scroll-triggered navigation.

### Scroll behavior
- [ ] Manual connector fill runs autonomously after first entry and repeats on its 10.4-second cycle.
- [ ] Manual active stage advances at four fixed animation boundaries and is unaffected by upward/downward scrolling.
- [ ] Connector reset is visually hidden; the next cycle begins with step 01 without a flash or reversed sweep.
- [ ] Sticky workflow rail stays within its parent section, releases at the end and does not overlap the fixed/sticky header.
- [ ] Sticky workflow is disabled on mobile, reduced motion and short viewports where the panel cannot fit.
- [ ] SVG connector draws once and does not repeatedly restart at small scroll oscillations.
- [ ] All scroll transforms are clamped and section-scoped.

### Motion accessibility
- [ ] Every animated icon has keyboard-focus behavior, not hover-only behavior.
- [ ] Icon playback is one-shot and can be replayed through an explicit hover/focus state.
- [ ] No required information is conveyed only by color, movement or a checkmark.
- [ ] Reduced motion leaves all text and diagram information visible.
- [ ] Focus indicators are not clipped by overflow or image masks.
- [ ] Decorative photos and artwork are ignored by assistive technology.

### Images and themes
- [ ] Every remote image loads from its approved Pexels or Unsplash CDN URL, or a locally self-hosted equivalent.
- [ ] Comparison copy sits on its separate opaque glass plane, never on top of image detail.
- [ ] CSS fallback remains attractive if a photo request fails.
- [ ] Crop and focal point are correct at 1440, 1280, 1024, 768, 390 and 360px.
- [ ] Text contrast is acceptable in light and dark themes. Shared solid/outline CTAs are checked in page light, page dark and the local dark-section scope.
- [ ] Images do not become full-bleed wallpaper or obscure the diagram/copy.
- [ ] No unapproved stock photography appears in other sections.

### Engineering and performance
- [ ] No React state update runs per scroll frame.
- [ ] No unbounded/infinite decorative loops remain, except the explicitly approved four-step setup sequence with a 10.4-second cycle and reduced-motion shutdown.
- [ ] No layout-affecting property is animated on scroll.
- [ ] Sticky ancestor chain is free of unintended overflow and transform contexts.
- [ ] No image causes content layout shift.
- [ ] No horizontal overflow at the supported viewport widths.
- [ ] Build, lint and available tests pass.
- [ ] The final preview is manually reviewed at desktop, tablet and mobile; build success alone is not visual sign-off.

---

## 10. Definition of done

The motion redesign is complete only when:

1. The page no longer relies on one generic reveal pattern for every section.
2. The manual process runs a continuous four-step loop independent of scroll and remains semantically honest.
3. Behind the generator is a real sticky, scroll-observed narrative on desktop and a normal-flow sequence on mobile.
4. The output map and validation pipeline explain relationships through restrained connector motion, not fake activity.
5. Real configurations, CLI recording and npm strip remain mostly still; the footer gets one short, non-repeating architectural close and then stays still.
6. All four approved image roles are present using local assets or the exact approved free Pexels CDN sources, with contrast and fallback treatment.
7. Light, dark, reduced-motion, keyboard, touch and the required viewport sizes pass.
8. Vercel reports the final code commit as READY and a human has reviewed the actual preview at desktop, tablet and mobile.

**Do not call the work finished because the page builds.** A successful build verifies compilation; the visual motion and sticky acceptance checks require a real browser review.


---

## 15 December 2026 — Capability story: shared scene and bounded stack

The five capability chapters now use one persistent image stage on desktop rather than five independent desktop backgrounds.

- The image stage occupies the right reading column and remains sticky for the duration of the chapter sequence. Five preloaded images share the same viewport and crossfade from the active chapter state.
- Each chapter has a bounded track wrapper and a sticky foreground glass panel. The wrapper boundary releases the panel before the next panel takes the reading position, so the composition reverses correctly when scrolling upward.
- The left progress rail is independently sticky within the capability-story parent. Its five rings are separate nodes with explicit line segments between them. No line is drawn through any ring.
- The active ring uses a brass-filled disc with a contrasting index. The animated outer stroke shows chapter reading progress; completed and upcoming states stay visually distinct.
- Use the central reading zone (rootMargin -46% 0px -46% 0px) to update the active chapter in both scroll directions.
- Tablet uses horizontal chapter navigation and normal-flow image/content panels. Mobile uses an inline progress strip and a ring beside each chapter heading.
- The three-stage Inputs → Resolve → Write explanation is a compact editorial sequence, not another sticky step rail.
- Reduced-motion mode disables image scale/crossfade timing and animated progress changes while retaining all chapter content and clear static states.
- On desktop viewports shorter than 760px, release all pinned/sticky capability elements and return to normal flow.

**Pass conditions**
1. The image stays in one fixed reading viewport while desktop chapters move through it.
2. All five image subjects crossfade without a blank frame or layout shift.
3. The active chapter ring has a brass-filled center and a contrasting number.
4. Connector segments stop before and after each circle; no connector crosses a circle.
5. Scrolling upward restores the preceding chapter and its image.
6. Tablet and mobile do not inherit the desktop sticky stack.
7. Long text and generated output remain reachable in both themes without horizontal overflow or a nested scroll trap.


### Stacking refinement
- On desktop, subsequent chapter tracks overlap the preceding track by 12svh. Later chapter panels receive higher stacking order, producing a deliberate card-over-card handoff.
- Keep inactive glass panels fully opaque. Do not fade the text plane; the photograph is atmospheric and must never compete with reading contrast.


---

## 15 December 2026 — Capability reading scene: single pinned panel

The capability section no longer stacks five independent sticky content panels. The final structure is one sticky stage controlled by a separate scroll sequence.

- Desktop left progress rail and right image/content stage remain sticky at the same top offset.
- Five invisible trigger zones establish the vertical scroll duration. The active trigger changes the shared image layers and the one visible frosted content panel.
- All five images are preloaded and share the same stage dimensions/crop. Crossfade duration is approximately 580ms, with only a subtle 1.018-to-1 scale settle.
- The active glass panel changes with a short opacity/8–10px reveal. Do not animate layout dimensions or overlap two readable content panels.
- Progress nodes are distinct circles. Four explicit connector segments stop at the circle boundaries. The active circle receives a solid brass fill; the SVG ring uses a contrasting stroke.
- Tablet uses sticky horizontal progress navigation and five normal-flow image/content chapters. Mobile removes sticky behavior and uses a compact position strip plus per-chapter image and ring.
- At desktop heights below 760px, switch to the responsive normal-flow treatment.
- Keep reduced-motion mode readable: no image scale/crossfade timing and no scroll-linked motion; the active chapter and all content remain available.

**Pass conditions**
1. Exactly one chapter content panel is visible in the desktop sticky scene.
2. The right image viewport never moves with an individual chapter.
3. Chapter image and content change together on downward and upward scrolling.
4. The left progress rail stays pinned for the full trigger sequence and releases at its end.
5. No connector crosses a ring; the active ring has a solid brass center and readable number.
6. No hidden content, nested scroll region, horizontal overflow or faded inactive text.
7. Tablet/mobile render every complete chapter in normal document flow.


---

## Capability sticky-card correction — 15 December 2026

The capability chapter story now uses actual CSS sticky cards rather than a shared panel controlled by hidden scroll triggers.

- Five right-column cards are direct children of one tall flex column. Each card sticks at a slightly increasing top offset and layers above the previous card.
- A normal-flow 1px sentinel before each sticky card is the active-chapter trigger. This avoids using sticky cards themselves as IntersectionObserver targets, since several pinned cards may remain intersecting at once.
- Each sticky card includes its own relevant chapter image and frosted-glass foreground panel. Image opacity/scale transitions are tied to the active sentinel; text remains fully opaque.
- The left progress rail pins to the same page scroll and is released at the end of the chapter stack.
- Four short connector segments join the five circular nodes without running through their centers. The active node is filled brass; its outer progress ring advances from the shared chapter scroll value.
- Sticky behavior is enabled at 1200px+ and 700px+ viewport height. Tablet gets a sticky horizontal navigator, while mobile receives a compact progress strip and normal-flow cards.
- Do not place overflow clipping, transform, filter, or paint containment on the chapter stack, layout or progress-column ancestors. The card itself may clip its own background image.


### Responsive observer correction
On desktop, observe the normal-flow chapter sentinels rather than the pinned cards. On tablet/mobile, observe the visible chapter articles because the desktop sentinels are display:none. Reconnect the observer when the 1200px / 700px layout media query changes.


## Capability progress navigator refinement — 15 December 2026

- The pinned left navigator is transparent in both themes and at every responsive breakpoint. No panel background, border, shadow or backdrop blur is allowed; remove the hard edge that made it read as a separate dark card.
- Remove the generic reading-progress pitch and redundant current-chapter copy. The chapter labels and choice counts are the navigation content.
- Replace circular rings with plain compact square markers. Only the active chapter marker is brass-filled; there is no circular stroke, perimeter border, halo or ring animation. Completed/upcoming markers remain unfilled.
- Keep a thin vertical connector and its restrained scroll-linked fill between marker positions. Do not draw the connector through a marker.
- The right-side frosted chapter panel remains the sole filled panel in the chapter composition and continues to carry readable content above the image atmosphere layer.
- Chapter titles are direct and descriptive: “Define the project foundation,” “Choose how application data is managed,” “Shape how the interface behaves,” “Set up reliable form handling” and “Build a consistent interface system.”
- Tablet's horizontal index has no containing background or border. Mobile keeps the compact active-chapter label and segmented progress strip without introducing a separate panel.

**Pass conditions**
1. The left rail visually disappears into the section surface except for its markers, labels and connector.
2. The active marker is solid brass with a contrasting number and has no ring or outline.
3. The right frosted panel remains the only background panel in the chapter composition.
4. No generic reading-progress headline or explanatory paragraph remains.
5. All five chapter titles describe the capabilities shown in their cards.


## Capability section card and vertical progress redesign — 15 December 2026

The capability story keeps its pinned vertical chapter index but removes the translucent full-bleed chapter image panels that allowed underlying card content to show through.

- Page and section background: use the same theme `--background` token. Remove the library's gradient pseudo-surface and avoid a contrasting full-width section band.
- Progress: one vertical five-step rail at every breakpoint. Completed marker = square brass check; active marker = solid brass square with contrasting number; upcoming marker = quiet outlined square. No circles, perimeter rings, outer halo or active glow.
- The vertical connector is a separate element between markers. Keep its track subtle and its scroll-linked brass fill restrained; it must not run under a marker.
- Desktop: left rail is sticky at the header-safe offset. Right chapter cards retain their staggered sticky handoff, but each chapter is a fully opaque `--surface-raised` surface with a single outer border.
- The content card must not rely on 88–96% translucent fills or backdrop blur. Those allowed previous chapter copy and image detail to bleed through the active chapter. Use an opaque card surface and opaque output blocks.
- Move each chapter image into a dedicated thumbnail beside the chapter heading. Do not put a full-bleed photo behind copy or below a frosted layer.
- Do not nest another bordered glass panel inside the outer chapter card. Use one card boundary and a clear internal content grid.
- Tablet/short desktop: keep the navigator vertical and side-by-side; release the sticky cards to normal flow.
- Mobile: keep the navigator vertical above the normal-flow content cards. Do not turn the tracker into a horizontal progress strip.

**Pass conditions**
1. One vertical progress rail is used across all breakpoints.
2. Active square is brass-filled and has no ring or outer glow; completed steps show a check.
3. Right cards are fully opaque in both themes and no lower chapter text bleeds through.
4. Photographs occupy isolated thumbnails, never the copy plane.
5. The capability section does not introduce a background band that differs from the page.
6. All capability text, output mappings and responsive behavior remain available.


## Capability active-visual narrative — 15 December 2026

The right-hand capability column is now a sticky image reference, not a sticky content-card stack.

- Desktop layout has three columns: tall vertical navigator / normal-flow chapter copy / sticky image stage.
- Distribute the five progress steps through a `clamp(500px, 70svh, 740px)` rail. Connector items flex to consume the space between square markers. The active step is brass filled; completed shows a check; upcoming is outlined.
- The chapter content column is regular document flow. No chapter article may use `position: sticky`, increasing top offsets, z-index handoff or negative margins to overlap another chapter.
- One right-side sticky figure holds five absolutely positioned image layers. Crossfade opacity and settle scale when the observed active chapter changes. Caption sits below the image and changes with the same active state.
- Observe normal-flow chapter articles with a section-scoped IntersectionObserver; use one shared active index for tracker, photo and caption. Do not observe hidden sentinels.
- Tablet keeps the vertical progress list on the left and puts each story image in a bounded header thumbnail. The shared right visual is hidden to protect reading width.
- Mobile uses a narrow vertical marker-only rail beside the chapter stream. Chapter headings keep the full category name and images move into the normal content flow below the heading. Never convert this section to a horizontal stepper.
- Reduced motion removes image crossfades/scale while retaining the correct active image and caption.

**Pass conditions**
1. The content cards never overlap or obscure one another during down/up scroll.
2. The right image remains pinned only inside the capability section and transitions to the active chapter.
3. Progress markers are spread down the left rail rather than clustered at its top.
4. Tablet/mobile preserve vertical progress but do not force a narrow center column beside a sticky image.
5. No image sits behind copy or causes copy contrast to vary by theme.


## Capability scene: pinned image under scrolling panels — 15 December 2026

This is the final layout model for the capability story. Do not implement a separate right image column.

- The section is a two-column grid: left vertical progress rail and right reading scene.
- The right reading scene is a single CSS grid cell shared by two children: a sticky background image stage at z-index 0 and a normal-flow list of chapter panels at z-index 1.
- The sticky image fills the right-side reading area. Five image layers are preloaded and crossfade on the shared active chapter index; add only a subtle scale settle. The image stays pinned within the reading scene's containing block.
- Each chapter panel scrolls through that same area over the image. It is a restrained frosted panel using a theme-aware surface mix and backdrop blur. Keep the surface opaque enough that all text/output values remain clear. Since cards no longer overlap, the only visible layer beneath the glass is the photograph.
- Chapter items remain in normal document flow with meaningful spacing; never use sticky positioning, negative offsets or z-index stacking on chapter cards.
- The active chapter observer reads all chapter article positions around the viewport's central reading line. Its state controls the active left marker and background image together.
- Tablet: use the same background-under-panel composition with a shorter sticky stage, a labelled vertical rail and comfortable content width.
- Mobile: keep the rail as a slim vertical marker column next to content, retain the shared image as a short sticky background and increase card surface opacity for legibility.
- Short viewports release sticky backgrounds and the left rail. Reduced motion uses the correct static chapter image without animated transitions.

**Pass conditions**
1. One pinned image background sits behind the right content panels.
2. Only the content panel moves; the background remains in place until the section ends.
3. Image changes follow the same active chapter as the vertical progress state and crossfade smoothly.
4. No duplicate image thumbnails or separate image column.
5. No overlapping chapter text or low-contrast output rows.
6. Responsive behavior preserves vertical progress and the background-under-panel concept.
