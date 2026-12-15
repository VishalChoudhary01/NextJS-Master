# NextJS Master — Scroll Motion & Scene Choreography

**Status:** Implementation-ready motion specification  
**Revision:** 15 December 2026  
**Repository:** \`VishalChoudhary01/NextJS-Master\`  
**Branch:** \`feature/abstract-brass-brand-identity\`  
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

**Design decision:** the page will not make every section move. It will use a deliberate mix of static editorial sections, one scroll-linked manual process, one sticky three-phase narrative, two diagram-led reveals and a small number of photographic depth layers. This creates rhythm by changing composition and scroll behavior—not by increasing animation everywhere.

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

- Animate only \`transform\`, \`opacity\`, SVG \`pathLength\` / stroke dash values and carefully bounded \`clip-path\` reveals.
- Do not animate width, height, grid tracks, margins, padding, top/left or layout-affecting properties during scroll.
- Use Motion values from \`useScroll\` and \`useTransform\` for continuous movement. Do not call React state setters on every scroll frame.
- Use \`useInView\` / Intersection Observer for discrete active-section and active-step changes.
- Use \`viewport={{ once: true }}\` for one-time reveals. Do not replay entrance sequences whenever a visitor scrolls slightly up and down.
- Do not use \`transition-all\`.
- Avoid permanent \`will-change\` on every section. Apply it only to a layer that is actively transformed.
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

Primary easing: \`cubic-bezier(0.22, 1, 0.36, 1)\`. Use linear mapping only for scroll-linked progress. Keep opacity changes subtle; do not dim readable copy while it is in its active reading region.

### 2.5 Reduced motion is a designed state

When \`prefers-reduced-motion: reduce\` is enabled:
- All copy, diagrams, code, images and navigation remain visible without waiting for an animation.
- Disable parallax, sticky storytelling, automatic sequences, path-draw playback and animated icon playback.
- Render progress diagrams in a stable final explanatory state. This is a visual diagram, not a live operation.
- Keep the manual progress line as a static connector; do not imply that the user completed any setup.
- Keep focus, active-step labels and current video chapter state understandable without movement.
- Do not hide content until Motion hydrates.

---

## 3. Page-wide scroll choreography

The landing page has three kinds of section behavior:

- **Still editorial scenes:** npm trust strip, Real configurations, UI primitives, CLI recording and footer. Their value comes from typography, evidence and composition—not animation.
- **Scroll-aware scenes:** The work before the work, Behind the generator, What shapes the output and Validated output. Their visuals respond to where the reader is in the explanation.
- **Depth scenes:** The work before the work, Two approaches, What shapes the output and Final CTA. Their images add atmosphere, but must remain behind content.

| Order | Section | Primary behavior | Supporting behavior | Sticky? | Parallax? |
|---:|---|---|---|---|---|
| 01 | Header | Sticky navigation surface changes after scroll threshold | Mobile menu enters/exits | Header only | No |
| 02 | Hero | Copy and terminal enter as two separate beats; terminal runs its own bounded transcript | Small action/step-rail reveal | No | No |
| 03 | npm trust strip | Remains still and readable | None | No | No |
| 04 | The work before the work | Four-step connector fills with the reader's section progress | Active step marker/icon responds once | No | Yes, 10–12px |
| 05 | Two approaches | The two image scenes reveal from opposite edges | Supporting evidence rows enter as one group | No | No |
| 06 | Behind the generator | Sticky phase rail tracks three narrative blocks as they enter the reading zone | One-time icon playback and marker/check transition | **Yes, desktop only** | Existing SVG layer: 8–10px |
| 07 | Real configurations | Primary file-tree visual reveals in a controlled sequence | Two supporting configuration summaries stagger once | No | No |
| 08 | What shapes the output | Input → resolver → generated architecture connector draws as the diagram enters | Output nodes appear in reading order | No | Yes, 10–14px |
| 09 | UI primitives | Specimen groups reveal as a single measured composition | A short row stagger | No | No |
| 10 | Real CLI recording | Video/player enters as one static media unit | Chapter highlight follows actual video time | No | No |
| 11 | Validated output and reliability | Diagram connector draws once; factual pipeline nodes remain static | Recovery rows reveal in reading order | No | No |
| 12 | Final CTA | CTA copy is revealed once | CTA artwork moves behind content | No | Yes, current ±28px desktop / ±14px mobile may be retained, then tune to ±18px / ±10px if it feels too strong |
| 13 | Footer | Static close | Quiet hover/focus only | No | No |

**Rhythm check:** do not allow three consecutive sections to use the same entrance direction, same layout split and same motion trigger. Still sections are intentional pauses between animated scenes.

---

## 4. Section-by-section implementation specification

### 4.1 Header and navigation — stable anchor

**Purpose:** keep navigation available without making the header feel like a floating app toolbar.

- Keep the existing sticky position and 68px header geometry.
- At the top of the page, use the transparent or page-matched surface already specified by the brand tokens.
- After the header crosses its scroll threshold, transition only the background tint, bottom border and shadow. Do not animate header height, logo size or nav position.
- The mobile menu should enter with a short opacity + 6px vertical movement. On close, return focus to the menu trigger and preserve focus order.
- Keep the theme control's stable first-paint icon and existing \`next-themes\` ownership. Theme switching is not part of scroll motion.

**Pass conditions:** header never jumps, anchor targets are not hidden below it, mobile menu is keyboard operable, and the scroll-state change does not cause text reflow.

### 4.2 Hero — deliberate opening, no background distraction

**Purpose:** make the terminal the product proof and establish the page's visual authority.

- Preserve the asymmetric copy + large terminal composition. The terminal must remain the largest visual object.
- Beat 1: eyebrow and headline enter together with a small opacity/translate reveal. Beat 2: supporting copy and actions follow with a short stagger. Beat 3: terminal enters separately after the copy has established context.
- Keep the terminal's typed transcript as the only ongoing hero motion. Its viewport height stays fixed; only its internal content scrolls.
- Do not place a photograph, abstract artifact, Three.js canvas or parallax object behind the terminal.
- The terminal's replay/reset/pause/choice behavior remains independent of page scrolling. Scroll must never change the selected CLI option.

**Trigger:** once on first page entry, not every time the hero returns to the viewport.

**Reduced motion:** render the complete transcript immediately in a readable static state. Do not make the visitor wait for a typing timer.

**Pass conditions:** no hero layout shift, terminal content is legible in both themes, no horizontal page overflow, and all terminal actions remain usable during and after scrolling.

### 4.3 npm trust strip — deliberate stillness

**Purpose:** create a visual pause after the hero and establish package credibility.

- Remove the entrance animation if it makes this strip feel like another card entering the page.
- Keep the npm mark, package/version, seven-day download value and destination in one quiet row.
- Use border and surface tone—not movement—to separate it from the hero and next section.

**Pass conditions:** values remain readable when data is unavailable; no count-up animation; mobile wraps naturally without truncating the package name.

### 4.4 The work before the work — reader-driven manual process

**Purpose:** let the visitor feel the sequence of manual cleanup before feature work begins.

**Composition**
- The section heading and short context remain aligned to the left.
- The four stages form one connected sequence, not four independent card shells.
- A photograph occupies the right-side atmosphere on desktop. Place a strong gradient/mask between photograph and text.
- The connector and marker remain in the foreground. The photo never covers a number, label or icon.

**Primary motion: scroll-linked connector**
- Attach \`useScroll\` to the four-step flow container, not the whole page.
- Use a section-relative range equivalent to the connector entering the middle of the viewport through the final step passing the reading zone. The line should start filling when the sequence is genuinely being read, not when the page is still far above it.
- Map the Motion value directly to the connector's scale/clip. Do not render progress using React state on every scroll frame.
- Use \`useMotionValueEvent\` only for step-boundary changes. Set the active stage only when the active index changes.
- The active square receives one perimeter trace when a new stage becomes active. It must not rotate continuously.
- The current icon plays once when its step becomes active. Hover and keyboard focus may replay it. Leaving hover must not stop an animation that is still required by the active state.

**Supporting motion: background depth**
- Use \`work-before-work.webp\` as a masked image layer on the right.
- Desktop drift range: 10–12px maximum across the section's visible range.
- The image layer moves; the text and step rail do not.
- On mobile, remove parallax and reduce the image to a low-opacity edge crop or a shallow background area.

**Meaning rule:** this is a reading-progress cue, not task completion. Do not turn the number into a checkmark or claim the visitor has completed manual setup.

**Pass conditions:** active stage follows actual viewport progress; scrolling backwards reverses the connector and active state correctly; no checkmarks appear; all four stages remain understandable with reduced motion.

### 4.5 Two approaches — contrasting visual scenes

**Purpose:** make the difference between conventional setup and choice-first generation immediately visible.

**Composition**
- Keep two broad visual fields separated by one fine rule, not two raised cards.
- Conventional/manual side uses the wireframe notebook photograph. Choice-first side uses the geometric architectural facade.
- Use the same image treatment, crop ratio and contrast-mask logic on both sides so the comparison feels fair.
- Keep the image as an atmosphere layer; the copy and evidence are always the dominant information.

**Primary motion: opposite-edge image reveal**
- Manual scene reveals from the left edge; structured scene reveals from the right edge.
- Use a bounded clip reveal of the image layer only. Copy remains visible and readable; it may enter with a small opacity change but no large slide.
- The comparison is revealed once when the two-panel composition enters view.
- Do not use a progress connector, checkmarks or moving arrows between the two panels.
- Do not add a sticky comparison panel. The reader should see both approaches together.

**Pass conditions:** the visual contrast is clear in both light and dark themes; copy never sits on an unmasked high-detail area; at 768px the composition stacks cleanly; the two images do not dominate the copy.

### 4.6 Behind the generator — the one sticky narrative scene

**Purpose:** explain Define → Generate in staging → Validate and promote as a scroll narrative rather than another static three-column row.

This is the only section that gets a sticky explanatory panel. It must earn that behavior by keeping a concise phase index visible while the visitor reads the three longer phase descriptions.

**Desktop composition (≥ 1024px)**
- Put the section header first.
- Below it, use a two-column layout: a compact phase rail on the left and three narrative phase blocks on the right.
- The left rail contains the three numbered/icon markers, a connected vertical line and the current phase label.
- Set the rail to \`position: sticky\` with \`top: calc(var(--header-height, 68px) + 24px)\`; align it to the start of the grid. It stays visible while the three phase blocks pass.
- The right column has enough vertical room for three distinct reading moments. Give each phase block clear spacing and one short explanation, not a large bordered card.
- Keep the existing vector artwork behind the section content as a low-opacity layer, if it adds depth after the sticky rail is present. Reduce its movement to 8–10px.

**Scroll behavior**
- The current phase is determined by the phase block entering a central reading zone (for example, an Intersection Observer root margin near \`-38% 0px -42% 0px\`). Use \`useInView\` or an equivalent observer. Do not poll scroll position in React.
- The rail's active marker updates when the relevant right-side phase enters the reading zone.
- Connector fill and the visited marker state follow the reader's direction. Scrolling upward must restore the earlier phase correctly.
- A visited phase may transition from number to check only as a *reading-sequence cue*. It must be visually clear that this is a walkthrough of the generator, not a live execution result. Keep the section label “Illustrative overview”.
- The active icon animates once on phase entry. Hover/focus can replay it. Do not leave it in an endless spin or loop.
- Do not auto-advance with \`setInterval\` or a timer. Scroll is the source of truth for the active narrative phase.

**Sticky safety**
- Do not put \`overflow: hidden\`, \`overflow: auto\` or a transform on an ancestor that changes the sticky containing block. The current section-level \`overflow-hidden\` must be removed or replaced with a clipping strategy that does not create a scrolling ancestor (for example, isolate the artwork in an absolute clipped child).
- Do not apply a transform to the sticky rail or its ancestors.
- Give the section enough height for all three narrative blocks; sticky must release naturally at the section end.
- Do not use CSS scroll snapping.

**Tablet and mobile (< 1024px)**
- Turn sticky off. Move the rail into normal flow above or beside the phase content.
- Keep all three phase blocks in reading order. Active phase may change as a block enters view, but there is no pinned panel.
- Keep the connector adjacent to the markers and prevent it from colliding with text.
- Do not force three columns at 768px if labels become cramped.

**Pass conditions:** sticky rail remains within its section, releases at the section end, never covers the header, active phase follows down-scroll and up-scroll, and no sticky behavior remains on mobile or reduced motion.

### 4.7 Real configurations — product evidence, not another interaction

**Purpose:** prove that the generator can produce meaningfully different project shapes.

- Keep one dominant real file-tree/output preview and two smaller supporting configurations.
- No tab selector, filter, carousel or wizard.
- Reveal the primary file tree as one composition: container/edge first, then directory rows in a controlled short stagger. Avoid a typewriter effect; the hero already owns the CLI typing language.
- Supporting examples reveal as two editorial blocks with a short stagger when their region enters view.
- Do not animate file additions as if a real generation is running. This is an illustrative snapshot.

**Pass conditions:** the primary example is visually dominant; tree text stays readable; file rows do not shift the surrounding layout; content works without JavaScript animation.

### 4.8 What shapes the output — diagram-led cause and effect

**Purpose:** make the relationship between selected project choices and generated architecture tangible.

**Composition**
- Use the modular building/model photograph as a masked depth layer on the map side.
- Keep the content structure explicit: Inputs → Resolve dependencies/providers → Write the selected architecture.
- The visual map is an original DOM/SVG diagram grounded in the generator snapshot. Do not turn it into another configurator or form.
- Keep labels and output paths on solid/quiet surfaces or under a strong contrast mask.

**Primary motion: connector path draw**
- Draw the primary SVG connector once as the section enters. If the page uses scroll progress for the line, bind it to the section's own range and clamp the effect to a single path; do not make nodes jump as the scroll value changes.
- Reveal nodes in the same order as the data flow: inputs first, resolver second, generated output third.
- Use no success green, progress percentage, spinner, fake install state or completion check. This explains a dependency decision; it does not simulate running the CLI.
- All map labels remain present in the DOM and readable at all times. Motion changes only their emphasis/connector visibility.

**Supporting motion: background depth**
- Desktop image drift: 10–14px maximum.
- Mobile: no parallax. Place the image as a shallow side/top crop before or behind the diagram with a dark/light theme mask.
- Avoid a second sticky panel in this section. The sticky narrative is reserved for Behind the generator.

**Pass conditions:** the relationship is understandable if the SVG animation is disabled; labels never overlap the photo; the path does not restart on small scroll oscillations; the same output map is visible in both themes.

### 4.9 UI primitives — composed specimen sheet

**Purpose:** communicate the supported primitives and their visual quality without looking like a dashboard or interactive playground.

- Keep the six DOM specimens in a deliberate editorial composition.
- Group the specimens by visual role (action, container, form primitives, divider/loading), not by an equal-card grid.
- Reveal the specimen region as one composition; then use a 55–70ms stagger for its small groups, not every DOM child.
- Keep all specimen controls inert/read-only as currently documented. Do not animate the input caret, focus ring or button state to imply user interaction.
- No parallax, sticky inspector or tab interaction.

**Pass conditions:** each primitive remains identifiable at mobile width; sample text is not clipped; layout is still useful without animation; there is no horizontal scroll.

### 4.10 Real CLI recording — respect the media

- The real recording remains the only source of claims about an actual run.
- Do not autoplay and do not add a mock terminal overlay, fake playback timeline or scroll-scrubbed video.
- Reveal the video and chapter rail together as one media composition. If this entrance makes the recording feel delayed, remove it entirely.
- The active chapter follows the actual video \`currentTime\`; it is media navigation, not task progress.
- Keep one video instance, 16:9, poster-first, native controls and \`preload="none"\`.

**Pass conditions:** no video load/play caused by scrolling; chapter selection seeks to the supplied timestamp; native controls work; only the current chapter is highlighted.

### 4.11 Validated output and reliability — factual pipeline, not a live status

**Purpose:** explain the real order of validation and what happens on failure.

- Keep the pipeline in source order. Use one horizontal/branched diagram at desktop and one vertical sequence at mobile.
- Draw the connector path once when it enters view. The nodes themselves are static facts; they do not animate into a success state.
- Failure/recovery rows appear as short editorial rows. Reveal the group once with restrained 6–8px movement and short opacity transitions.
- No sticky pipeline. No number counters, percentage, fake green check, shimmer, spinner or “build passed” animation.
- Preserve the conditional TypeScript / ESLint / Biome detail and best-effort cleanup/final-move behavior from the generator source.

**Pass conditions:** the viewer can distinguish mandatory checks from conditional quality gates; no UI suggests a real build is running; all failure details remain visible without hover.

### 4.12 Final CTA — one calm depth moment

- Keep CTA and footer on the continuous Carbon/Ink surface.
- Copy reveals once. The install command remains a static selectable command with an actual copy action.
- Retain the existing \`hero-framework.svg\` behind the right side only. Keep movement vertical and background-only.
- Current values are slightly high for the new overall motion budget. Target ±18px desktop and ±10px mobile; adjust after checking at 1440px and 390px.
- Do not animate command text, create a faux terminal or add another stock photograph.
- Footer begins below one fine divider and remains still.

**Pass conditions:** artwork never reduces command contrast; the copy action announces success/failure; reduced motion fixes artwork at 0px; CTA/footer continue as one visual surface.

### 4.13 Footer — close the page quietly

- No parallax, staggered cards or reveal-on-every-link.
- Keep hover/focus states short and visible. Back-to-top respects reduced motion.
- The footer is an intentional pause after the CTA, not one more animated scene.

---

## 5. Image assets and delivery decision

The selected images are all from Pexels photo pages that identify the items as free to use. The Pexels license allows free personal and commercial use, modification and use on websites/apps without mandatory attribution; it prohibits implying endorsement and redistributing unmodified images as stock assets. Keep source links and photographer names in the asset manifest.

### Approved image set

| Asset | Pexels source / creator | Role | Crop and placement | Direct live image |
|---|---|---|---|---|
| \`work-before-work.webp\` | [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/) | Manual planning atmosphere | Wide crop; right 42–48% of the section; mask heavily toward the text side | [Pexels CDN](https://images.pexels.com/photos/5476052/pexels-photo-5476052.jpeg?auto=compress&cs=tinysrgb&w=1800) |
| \`two-approaches-manual.webp\` | [Notebook Beside the Iphone on Table — picjumbo.com](https://www.pexels.com/photo/notebook-beside-the-iphone-on-table-196644/) | Conventional approach / UI wireframing | Wide, focus on notebook/wireframe; keep phone as secondary context | [Pexels CDN](https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1600) |
| \`two-approaches-structured.webp\` | [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/) | Structured approach / repeatable architecture | Wide geometric crop; use grayscale or restrained warm treatment to align with Ink & Brass | [Pexels CDN](https://images.pexels.com/photos/3038740/pexels-photo-3038740.jpeg?auto=compress&cs=tinysrgb&w=1600) |
| \`output-modular-model.webp\` | [Close Up Shot of a Miniature Building — Steph](https://www.pexels.com/photo/close-up-shot-of-a-miniature-building-13727724/) | Architecture/output map depth | Wide crop to show modular form; position away from diagram labels | [Pexels CDN](https://images.pexels.com/photos/13727724/pexels-photo-13727724.jpeg?auto=compress&cs=tinysrgb&w=1600) |

### Delivery rule for this implementation

1. **Preferred production form:** download each selected photo from its Pexels page, optimize to AVIF/WebP and keep it under \`public/images/sections/\`. Record retrieval date, original dimensions, optimized dimensions, creator and source page.
2. **Allowed fallback:** where a binary file cannot be transferred into the repository, use the exact Pexels CDN URL above as a live image source. The URL must be kept in the asset manifest, must not be generated from a URL pattern at runtime and must not be replaced by an arbitrary third-party mirror.
3. Use a responsive \`img\`/Next Image layer with empty alt text and \`aria-hidden="true"\` because the images are decorative. Prefer lazy loading and async decoding for below-fold images. Use the existing theme-aware gradient mask over each image.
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
| Global reduced-motion and theme-safe styles | \`src/app/globals.css\` | Add only the named motion tokens and narrow scene classes; remove conflicting transition/overflow behavior |
| Manual progress | \`src/sections/problem/problem-section.js\`, \`step-flow.js\`, \`pipeline-connector.js\`, \`step-node.js\` | Section-scoped scroll progress; active-step boundary update; icon one-shot controller |
| Comparison scenes | \`src/sections/comparison/comparison-section.js\`, \`comparison-card.js\` | Opposite-edge image reveal; no generic card rise |
| Sticky workflow | \`src/sections/workflow/workflow-section.js\`, \`workflow-desktop.js\`, \`workflow-mobile.js\`, \`workflow-progress.js\`, \`workflow-step.js\` | Replace timed auto-advance with section-scoped active phase observer; add sticky desktop rail; keep mobile flow normal |
| Real configurations | \`src/sections/project-examples/project-examples-section.js\`, \`folder-preview.js\` | Staged file-tree composition reveal; preserve static data |
| Output map | \`src/sections/what-shapes-output/what-shapes-output-section.js\` | Add path reveal and masked model image layer |
| UI primitives | \`src/sections/shadcn/shadcn-section.js\` | Reveal groups, not every specimen |
| Real recording | \`src/sections/proof/proof-section.js\`, \`chapter-list.js\`, shared \`CliVideo\` | Keep media lifecycle independent of scroll |
| Validation | \`src/sections/validation/validation-section.js\`, \`validation-pipeline.js\`, \`validation-step.js\` | One diagram line reveal; no fake success animation |
| CTA | \`src/sections/final-cta/final-cta-section.js\` | Tune parallax range and verify reduced motion |
| Images | \`src/sections/*\` + \`public/images/sections/\` | Use only manifest-approved Pexels URLs or self-hosted assets |

### Sticky workflow implementation notes

- Build the sticky rail and the three phase blocks in one section component so their active state has a single source of truth.
- Prefer one observer per phase block (or a single observer with three refs) to detect the active reading block.
- Use a stable ordered phase ID array; never infer phase order from DOM query results.
- When the active phase changes, update only the rail marker/label and AnimateIcons controller. Do not re-render the entire section for each scroll frame.
- The sticky element must remain in normal flow. Do not use fixed positioning.
- A phase can be considered visited when the reader crosses its end threshold; moving upward must remove later visited states where the narrative has not yet been passed in the current direction.

### Scroll value implementation notes

- Every section-scoped \`useScroll\` must receive a stable element ref and explicit offsets.
- Progress lines should animate their scale on the axis aligned with the rail, with \`transform-origin: top left\` for horizontal or \`top center\` for vertical.
- Do not tie text opacity to scroll progress. Text should remain fully readable.
- Use a clamped Motion transform. Do not allow extrapolated values outside the defined range.
- When using \`useMotionValueEvent\`, compare the computed active index with the previous active index before calling state setters.
- Clean up observer and icon controller effects on unmount.

---

## 8. Build order and implementation gates

### Phase 0 — Baseline and source audit
- [ ] Confirm the exact branch head and preserve the current working implementation.
- [ ] Review the current component behavior at desktop and mobile before changing the scroll system.
- [ ] Confirm generator snapshot data still matches the CLI source. Do not change product facts during motion work.
- [ ] Record any current section overflow, sticky blockers and scroll event/state updates.
- [ ] Confirm the package/API version for \`@animateicons/react\` and the supported icon controller methods before wiring one-shot playback.

**Gate:** no code changes until each existing interaction that must be preserved is identified.

### Phase 1 — Asset delivery and composition
- [ ] Create \`public/images/sections/\` only for assets that are actually downloaded.
- [ ] Use the four approved image source pages and direct CDN links in the manifest.
- [ ] Confirm each image loads at the chosen width and can be cropped without hiding its subject.
- [ ] Add dark/light contrast masks and a CSS fallback.
- [ ] Test lazy loading and prevent layout shift with explicit aspect ratio or dimensions.
- [ ] Keep remote-image handling isolated; no arbitrary URL construction.

**Gate:** every image has a visible purpose, correct license/source record and a no-network fallback.

### Phase 2 — Manual progress and comparison scenes
- [ ] Rework the manual process line to be section-scroll-linked.
- [ ] Verify downward and upward scroll behavior.
- [ ] Implement active step icon playback on activation, hover and keyboard focus.
- [ ] Remove completion checkmarks from the manual process.
- [ ] Implement left/right image reveal on the comparison scene.
- [ ] Remove unnecessary generic rise animations from those two sections.

**Gate:** progress accurately reflects reading position; the comparison reads as two distinct visual scenes without a card-grid feel.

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
- [ ] Tune CTA image movement to the agreed range.
- [ ] Confirm CTA command remains static, selectable and independently copyable.
- [ ] Keep footer static.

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
- [ ] Manual connector fill follows the section's viewport progress, not an interval.
- [ ] Manual active stage updates only at boundaries and reverses correctly on upward scroll.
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
- [ ] Every remote image loads from its approved Pexels CDN URL or a locally self-hosted equivalent.
- [ ] CSS fallback remains attractive if a photo request fails.
- [ ] Crop and focal point are correct at 1440, 1280, 1024, 768, 390 and 360px.
- [ ] Text contrast is acceptable in light and dark themes.
- [ ] Images do not become full-bleed wallpaper or obscure the diagram/copy.
- [ ] No unapproved stock photography appears in other sections.

### Engineering and performance
- [ ] No React state update runs per scroll frame.
- [ ] No unbounded/infinite decorative loops remain.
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
2. The manual process is genuinely scroll-linked and remains semantically honest.
3. Behind the generator is a real sticky, scroll-observed narrative on desktop and a normal-flow sequence on mobile.
4. The output map and validation pipeline explain relationships through restrained connector motion, not fake activity.
5. Real configurations, UI primitives, CLI recording, npm strip and footer are allowed to stay mostly still.
6. All four approved image roles are present using local assets or the exact approved free Pexels CDN sources, with contrast and fallback treatment.
7. Light, dark, reduced-motion, keyboard, touch and the required viewport sizes pass.
8. Vercel reports the final code commit as READY and a human has reviewed the actual preview at desktop, tablet and mobile.

**Do not call the work finished because the page builds.** A successful build verifies compilation; the visual motion and sticky acceptance checks require a real browser review.
