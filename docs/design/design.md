# NextJS Master — Landing Page Design Specification

**Status:** Whole-page experience plan revised; design document and asset map updated before the next implementation pass  
**Repository:** `VishalChoudhary01/NextJS-Master`  
**Branch:** `feature/abstract-brass-brand-identity`  
**Document:** `docs/design/design.md`  
**Product:** NextJS Master  
**CLI package:** `nextjs-master-setup`

This document is the source of truth for the landing-page redesign and its implementation. It extends the visual direction in [brand-identity.md](./brand-identity.md). The Figma exploration is not a dependency for implementation; build from this specification and refine the result in the running application.

---

## 0. Revision authority — 15 December 2026

**This revision is the current authority for the full landing-page story, section order, section composition, imagery, motion, icons, theme behavior and responsive layout. It supersedes conflicting older implementation notes later in this document.** The next implementation pass must follow the complete section map in §18. Do not start component work until this plan is understood as one page-wide system.

### 0.1 The product experience is a real-looking CLI terminal

The central demonstration is a **single continuous terminal session**, not a web form, selection-card interface, or terminal-themed collection of settings panels.

The terminal should look like a convincing command-line environment: deep black/near-black terminal surface, clear monospace output, shell prompt, command, question prompts, selectable CLI options, current selection marker, previous answers, generated output and command feedback. It should read as a CLI first—not a generic dark card with a terminal icon.

The intended sequence:

1. The terminal opens in a calm ready state.
2. The install command is typed/revealed and appears to run within the terminal presentation.
3. The CLI introduction and first wizard question appear in sequence.
4. Options are presented using terminal conventions (for example, a current-line marker, selection indicator and keyboard-like navigation), not as standalone web cards.
5. The visitor chooses an option within the terminal. The choice is written into the terminal history and the next prompt follows.
6. Optional and conditional questions appear only when the generator's real logic requires them. Irrelevant questions are skipped.
7. The same terminal session continues through the selected configuration and shows an honest summary of the choices and expected generated architecture.
8. The session can be replayed/reset and paused where automatic playback is provided. Visitors can make choices; the experience must not become an uncontrollable animation.

The terminal history should remain visible in a fixed, considered viewport. New output may scroll the terminal content internally, but must not resize the whole hero, move surrounding sections, or cause the page to jump. Scroll-follow must not fight manual scrolling.

**Truthfulness:** this is a browser-side CLI demonstration that follows the real generator's prompts and conditional behavior. It does not execute npm on the visitor's machine. It must never claim that packages were installed, a project was written to disk, validation passed or a build completed unless that event was genuinely produced by an actual execution. The existing CLI video remains the evidence of a real run.

Use the generator repository as the source of truth for prompts, ordering, defaults, optional questions, dependencies, generated files, validation sequence and package version. Pin the browser demo data to the audited package version and generator commit. If the generator changes, update the snapshot deliberately rather than improvising new prompts in the landing app.

### 0.2 Hero: content and terminal composition

The hero must be designed around the terminal as the main product visual.

- Explanatory content occupies the left side; the continuous terminal occupies the right side and is allowed to **bleed to / align flush with the right edge of the page composition**.
- Do not constrain the hero to a conventional 7/5 grid or force the terminal into a small, centered card.
- Do not treat `max-w-7xl`, the existing 1280px `Container`, or another arbitrary maximum width as a global rule. Use responsive page gutters and let the content/terminal composition use available width. A maximum width is allowed only when it solves a demonstrated readability or alignment problem; it must not shrink the terminal or leave arbitrary empty space.
- The text column must have enough width for a confident headline and natural copy wrapping. Do not make the copy narrow merely to preserve a template-like column ratio.
- Keep terminal typography legible and the prompt/output hierarchy clear. Use less aggressive font weights; do not make every heading or label bold.
- Avoid a chain of unrelated square bordered panels around every hero element. The terminal itself can have a carefully designed edge, but the overall composition should feel editorial, modern and intentional rather than like a generic dashboard.
- The terminal can visually extend beyond the normal content gutter on the right at desktop sizes. At smaller widths it becomes full-width below the copy, with no page-level horizontal overflow.
- Mobile order: heading/copy/actions first, then the terminal. Keep controls intrinsic-width unless a full-width action is genuinely needed.
- Approved hero message: “Start with a Next.js stack that fits your project.” Supporting copy explains the project choices, selected dependencies, generated structure and validation without relying on a generic slogan.

### 0.3 Three.js, WebGL, Motion and iconography

The hero is a typography-and-terminal composition; do not place a decorative artifact, image or WebGL scene behind the terminal. The terminal is already the visual proof and must remain unobstructed. Use Motion for a one-time staggered reveal of the eyebrow, headline, explanation, actions and workflow rail, followed by a separate restrained terminal entrance. The terminal’s own typed transcript provides the ongoing motion.

Do not add Three.js/WebGL to the hero just to fill space. Reconsider a 3D element only if it becomes a distinct, visible product interaction that does not sit behind or compete with the terminal. Keep the current hero lightweight, semantic and useful without a canvas.

Use **AnimateIcons from animateicons.in** for purposeful icon interactions. Confirm the current package/API and available icons before implementation. Use it selectively for meaningful actions and states (for example copy/success, play/pause, theme, external link or selection feedback). Do not animate every icon and do not substitute generic Lucide icons where a suitable AnimateIcons interaction is specifically intended.

### 0.4 One CLI replay; no repeated configurator

The hero terminal is the page's single CLI presentation. It is an accessible, illustrative replay of the real command sequence, not a second browser-based configuration form. Its job is to show the product's language, commands, output and technical credibility. The real CLI is where a visitor configures and generates a project on their own machine.

- Keep the command transcript in the hero. Preserve the canonical command, terminal history, internal scroll-follow behavior, replay timing and reduced-motion transcript.
- Do not add a full interactive wizard or another terminal-shaped form below the hero.
- Do not recreate project-type, language, styling, state, experience, form or UI option controls as cards/tabs in later sections.
- **Real configurations** is a product-outcome showcase. Show representative Landing Page, Website and Dashboard results without asking visitors to configure them.
- **What shapes the output** is a visual explanation of how verified choices affect packages, providers, configuration and generated files. Use static cause/effect examples and an architecture map, not editable fields.
- **UI primitives** is a visual specimen sheet showing supported shadcn components, not a component selector or form.
- Keep each section's example grounded in the versioned generator snapshot. If a page uses an example branch, label it as an illustrative supported path rather than claiming it was generated during the visit.
- Where an explanatory panel changes, reserve a stable content region and animate only the content inside it. Do not create layout jumps.

This removes the duplicate configurator feeling while keeping the terminal, project examples, output mapping and supported UI story.

### 0.5 Progress and icon motion are two coordinated states

Do not repeat stepper designs across the page. The two progress sections have different purposes, but **both must visibly animate the icon for the active step and retain hover/focus playback**.

**The work before the work**
- Keep four manual-setup stages: remove unused packages, delete starter files, adjust configuration, then start building.
- The connector is linked to the visitor's scroll position. It fills as the visitor moves through the sequence; it is a reading cue, not a task tracker.
- Determine the active stage from the scroll progress crossing each stage's position. The active icon animates while its stage is active; hovering or keyboard-focusing any stage icon also triggers that icon.
- When a stage is no longer active and is not hovered/focused, stop the animation and return it to its resting state. Do not change the number into a checkmark and do not invent task completion.
- Draw a one-pass brass perimeter around the active icon/number container when a new stage becomes active. The outline draws around the square; it does not rotate endlessly.

**Behind the generator**
- Keep one auto-playing, three-phase sequence: define the project; generate in staging; validate and promote.
- It is explicitly labelled as an illustrative overview, not a live CLI run. The connector fills in sequence; the active square's brass outline draws once around its perimeter; completed numbers transition to checkmarks.
- The active phase icon must animate automatically on phase entry. Hovering or keyboard-focusing that icon must also animate it. If the visitor leaves the icon while its phase is still active, keep the phase animation running; stop it only when the phase is complete and it is no longer hovered/focused.
- Run once on viewport entry, stop at the completed state and never loop.

**AnimateIcons implementation rule**
- Use the installed `@animateicons/react` package and its current `useIconHover` / imperative ref API. The official package documentation confirms that icons expose `startAnimation()` and `stopAnimation()`, and documents `useIconHover` for parent-triggered hover/click behavior: https://www.npmjs.com/package/%40animateicons/react.
- Do not assume a bare imperative ref also preserves built-in hover behavior. A controlled icon must explicitly compose its automatic active state with pointer hover and keyboard focus. Keep one controller for the icon so one source does not stop an animation still required by the other.
- Prefer pointer/focus enter and leave handling or the official helper, while respecting reduced motion. Never rely on hover alone for keyboard or touch users.

Under reduced motion, preserve every label and stage, show the final static sequence, and suppress automatic icon/outline animation. Actual operation progress and success must always come from real operation state; these two diagrams remain explanatory.

### 0.6 Required product story and section consolidation

The page must tell one coherent story and avoid repeating the same configuration interaction:

1. **The work before the work** — explain the manual cleanup that often precedes feature work.
2. **Two approaches** — compare a conventional starter workflow with choose-first generation.
3. **Behind the generator** — explain the three factual generation phases.
4. **Real configurations** — show Landing Page, Website and Dashboard as grounded output examples.
5. **What shapes the output** — combine the useful content from Conditional Generation and Capabilities. Explain how project type, language, styling and selected capabilities change dependencies, providers, configuration and files.
6. **UI primitives** — retain the shadcn/ui story and supported Button, Card, Input, Label, Separator and Skeleton primitives, including the Tailwind CSS v4 condition.
7. **Validated output and reliability** — combine the staging, install, integrity, build, conditional quality-gate and failure-recovery story in one section.

Also preserve the hero CLI replay, npm trust strip, real CLI video and chapter navigation, final CTA and footer. The separate **Conditional generation** form and separate **Capabilities** tab panel are retired as standalone sections; their verified explanation is consolidated into **What shapes the output**. The separate **Reliability** section is merged into **Validated output and reliability**. Keep one npm trust strip after the hero; do not add a second npm activity section later in the page.

Do not remove the generator's actual supported behavior. Re-present it as static cause/effect examples and output evidence rather than another configurator.

### 0.7 npm identity and theme contrast

Whenever the npm package is referenced as a product/resource destination, use its recognizable npm brand mark (from the existing React Icons dependency or a verified brand asset) next to the label. Do not use a generic package icon in place of the npm identity. Keep package destinations and package name correct.

Every theme-sensitive control must be checked in both themes:
- Brass/yellow button background uses dark, readable text.
- Dark button background uses light, readable text.
- Light surfaces use dark foregrounds; dark surfaces use light foregrounds.
- Theme icon/control state must match the active theme at first render and after switching.
- Verify contrast for text, borders, selected states, disabled states, focus rings and icon-only controls. Do not assume brand accent contrast passes automatically.

### 0.8 Layout, content flow and responsive rules

- Avoid unnecessary max-width constraints and arbitrary whitespace. The previous 1280px container must not dictate every section.
- Use page-level responsive gutters; allow sections and media to use wider or asymmetric layouts when their content warrants it.
- Avoid narrow copy columns, unnecessary font weight, repetitive squared cards and excessive borders.
- Allow content to wrap naturally. Small tags, options, labels and controls should not stretch just to fill a row.
- Any changing selection/description must not cause the next section to jump. Keep a stable content region and animate changes inside it.
- Use full-bleed or right-edge media only where it supports the intended composition; maintain safe gutters and legibility on mobile/tablet.
- Section spacing should come from the relationship between the content, not from a fixed repeated template.

### 0.9 Approved whole-page section order

Use this as the only rendered page order:

1. **Header and navigation.**
2. **Hero** — copy and one auto-running CLI replay. No image or pattern behind the terminal.
3. **npm trust strip** — package identity, live version and last-seven-days download count.
4. **The work before the work** — four-stage manual cleanup story with an atmospheric blueprint photo layer.
5. **Two approaches** — conventional setup versus choose-first generation, with distinct photographic backgrounds for the two sides.
6. **Behind the generator** — one connected three-phase illustrative sequence and a restrained architectural pattern.
7. **Real configurations** — representative Landing Page, Website and Dashboard output examples; no configuration form.
8. **What shapes the output** — one architectural cause/effect explanation combining conditional generation and capability mapping, with a locally hosted architectural-model image layer.
9. **UI primitives** — a static specimen composition of the supported shadcn primitives, not an interactive form.
10. **Real CLI recording** — one native video with chapter navigation.
11. **Validated output and reliability** — one section combining the real validation pipeline and failure/recovery behavior.
12. **Final CTA** — canonical install command, npm package action and CTA artwork.
13. **Footer** — continuous Carbon/Ink closing surface.

The page must not contain a separate interactive wizard, a separate capabilities category navigator, a second npm activity section or a separate reliability section. The hero terminal is the only terminal-style presentation. The real video is the only Watch proof. The CLI package remains the authority for all factual examples.

The workflow rail auto-plays once when it enters the viewport. Its connector fills to each phase; its active marker draws a brass border around the square once; the active icon animates automatically and also responds to hover/focus; completed numbers become checkmarks. It then stops at the completed state. The manual-setup trace remains scroll-linked, uses an active-step icon with hover/focus playback, and never presents a checkmark or false task completion.

### 0.10 Phased implementation and terminal design gate

The revised direction is approved for implementation, with delivery performed one component or section at a time.

- Start with the header. Complete its layout, destinations, responsive menu, theme states, focus states and accessible interactions before moving down the page.
- Keep each implementation pass scoped to its named component or section. Verify the pass before beginning the next one; do not let a later section's work leak into the current pass.
- Rework the hero after the header. The hero must replace the current form-like preview with the single continuous terminal experience described in §0.1–0.3.
- **Before writing terminal implementation code**, prepare and review a scene-by-scene storyboard: initial ready state, command reveal, CLI introduction, each real question, the available choices, which questions are optional or conditional, how selected answers enter the transcript, how the next prompt follows, and the expected-output summary.
- Map every prompt, option, default, skip rule and output effect to the audited generator source. Record the exact package version and generator commit used for the demo snapshot. Do not invent prompt wording or conditional behavior.
- Plan the terminal's presentation controls and interaction behavior: keyboard and pointer selection, pause/continue, replay/reset, bounded internal scrolling, stable viewport, mobile behavior and reduced-motion fallback.
- Plan the hero’s DOM motion as part of the storyboard: stagger the copy once, bring the terminal into place once, then let the accessible terminal transcript run. Do not add an obscured background scene.
- Use Motion and AnimateIcons only where they serve the terminal's actual interaction. Confirm AnimateIcons package/API before adding it.

The terminal storyboard is its own review checkpoint between the hero direction and terminal coding. Ask for product decisions only where the generator's real behavior leaves a meaningful choice; otherwise use the verified implementation as the source of truth.

### 0.11 Shared button system

Use one shared `Button` primitive across the landing page. The primitive owns the visual variants, sizes, link/button semantics, icon slots, loading/disabled states and interaction behavior. Individual sections must not recreate CTA styling.

- Supported visual variants: **solid** and **outline**. Keep the established 4px radius; never use pill buttons.
- Styling is authored with Tailwind CSS v4 utilities. Motion from `motion/react` owns the short, event-driven lift, metallic sweep, perimeter trace and icon response. Do not add component-specific button CSS, CSS keyframes, global button selectors or custom animation classes.
- Solid uses a three-stop theme token gradient. Light mode uses deep antique brass with warm paper text; dark mode and `.brand-dark-section` use pale brass with ink text. All three gradient stops must preserve readable label contrast.
- Solid hover: one diagonal metallic highlight crosses the surface, the button lifts 1px and its shadow deepens slightly. The gradient itself remains stable; do not rely on brightness filters or a continuous glow.
- Outline uses a quiet theme-raised surface, current foreground and a brass-tinted border. Hover draws one thin perimeter trace and passes a subtle brass wash across the surface. It must remain visibly secondary to solid.
- Shared semantic tokens are declared in the existing theme scopes and exposed through Tailwind's `@theme inline`: solid gradient stops/border/foreground, outline surface/border/wash and shadow colors. The `.brand-dark-section` scope must define the same semantic tokens as `.dark`, so local dark sections do not depend on the page theme.
- Both variants share a 1px lift, restrained 3px trailing-icon response, 140–200ms micro feedback and visible keyboard focus ring. No particle decoration, bouncing, pulsing or long-running hover animation.
- Reduced-motion mode removes decorative movement while preserving static contrast, hover/focus surface feedback and all functionality. Touch environments must not retain hover state.
- Support small, medium and large sizes, leading/trailing icons, full-width layout, disabled and loading states, and both Next Link and native button semantics.
- Use the shared primitive for header, hero, section CTAs and footer. Keep utility controls such as icon-only copy buttons separate.

### 0.12 Hero asset and layer map

The hero asset plan is intentionally minimal: no decorative artifact, photograph or WebGL canvas sits behind the terminal. The composition uses three elements only:

1. Theme-aware paper/Ink section surface.
2. Clean copy, actions and the compact Configure → Generate → Validate rail on the left.
3. The opaque Carbon terminal on the right, with all prompts and output in semantic DOM.

The hero must look complete through typography, spacing and motion alone. Keep it free of background images, abstract objects and hidden detail; the terminal is the visible product proof.

### 0.13 Auto-running terminal sequence — audited CLI source

The hero terminal is a continuously auto-running, illustrative replay of the real **NextJS Master Setup** workflow. Its shell uses a warm Ink surface (`#10100E`) close to black, with a slightly lighter Ink title/footer rail, a restrained warm border and a soft layered shadow. It uses the audited package source `VishalChoudhary01/NextJS-Master-Setup`, package **0.4.2**, commit `57365529bf3887129d814f1a00d63b37e27e2ea8` (15 December 2026). Its output order is grounded in `src/wizard/index.js`, `src/cli/main.js`, `src/generator/scaffold.js`, `src/generator/install.js`, `src/validation/pipeline.js` and `src/cli/summary.js`.

**Automatic sequence**
1. Type `npx nextjs-master-setup@latest` character by character.
2. Replay one representative Landing Page configuration in the actual CLI prompt order: project name, project type, language, package manager, styling, code quality, core capabilities, state/data choices, UI choices, Navbar and Landing sections.
3. Replay the CLI's scaffold, conditional architecture, selected-package installation and validation phases in source order.
4. Type the two next-step commands printed by the CLI: `cd my-next-app`, then `npm run dev`.
5. Show a restrained Next.js development-server ready state, pause, then restart the sequence cleanly.

The sample answers use TypeScript, npm, Tailwind CSS v4, ESLint, React Compiler, Motion, Lenis, theme support, React Icons, tailwind-merge, Navbar, and Hero/Features/CTA. Redux, Zustand, React Query, React Hook Form, Zod, Lucide, shadcn/ui and clsx are not selected. This yields 10 optional packages in the audited dependency manifest for this example: five runtime dependencies and five dev dependencies.

**Authentic CLI phase order**
- The real wizard gathers its prompt answers before the scaffold step.
- `src/generator/scaffold.js` logs `Creating the current Next.js scaffold...`.
- `src/cli/main.js` prints the CLI intro and package/language/styling/capability summary.
- The CLI generates conditional architecture in its staging directory.
- `src/generator/install.js` prints the selected dependency plan and runs one package-manager install pass.
- `src/validation/pipeline.js` validates generated files/imports, runs the Next.js build, runs TypeScript type checking for TypeScript, and runs ESLint or Biome when selected.
- Only after validation passes does the CLI promote the staged project and print the `cd` and dev-server commands.

The browser animation is a **demo replay**, not a shell, and never executes npm, creates files, installs packages, builds a project or starts a server. Use the real-run recording elsewhere on the page as proof of actual CLI execution. Keep the visible status/footnote clear enough that the animated replay cannot be mistaken for a live user installation.

**Motion and behavior**
- Store the command, ordered prompt data, available choices, selected defaults, output groups, tone and timing in the dedicated `terminal-commands.js` snapshot. Keep it aligned with the audited wizard schema and package version.
- Reveal typed commands and project-name/section answers with a Motion value and a left-to-right clip reveal. The full monospace string reserves its width before playback; the caret follows the reveal position. Do not update React state for each character and do not animate glyphs vertically, with blur or with spring transforms.
- Present the real CLI questions in their source order. Single-choice and Yes/No prompts use a separate moving terminal selector that settles on the selected answer. Landing sections use a multi-select list with progressive check-state reveal. These are visual replay states, not clickable browser form controls.
- Group generation, installation and validation output into short batches with a restrained line stagger. Do not fabricate percentage progress or claim the site is actually running npm/build commands.
- Use `motion/react` already installed in the project; do not add another animation package. Use one sequential playback loop with cleaned-up timers and stop the active Motion control on unmount.
- Keep previous command and output groups in a fixed-height, internally scrollable viewport. Insert each active command/answer once and keep the same keyed DOM row mounted when its text completes. Use one Motion spring to follow the latest content height when a new prompt or output group is appended; retarget the spring rather than restarting native smooth-scroll animations. Do not write scroll position during typing or selector movement. Manual scroll-up stops the spring and suspends auto-follow until the visitor returns near the bottom.
- Start playback once when the terminal enters the viewport. Page scroll is independent: scrolling down/up never pauses, accelerates, rewinds, scrubs or restarts the CLI sequence. Hold the final ready state briefly, then replay with a quiet handoff.
- Reduced-motion users receive the complete, readable transcript immediately, with no autoplay, typing, selector movement, output reveal, automatic scrolling or blinking cursor.
- Keep every terminal character, status, command and output in regular selectable DOM. Do not use canvas or WebGL for text. The window uses a 6px radius, deep near-black Ink fill, warm low-contrast separators and a layered soft shadow; avoid a pure #000 slab, bright gold outlines or glow.
- Keep the terminal window chrome minimal and authentic. No execute buttons, editable answer inputs, wizard navigation, option cards, browser form controls or progress panels.
---

## 1. Purpose and design goals

Redesign the existing NextJS Master landing page so the product is understood quickly and the interface demonstrates what makes the generator different:

> **Build the project you need. Leave out what you don't.**

NextJS Master is a condition-driven Next.js CLI generator. Visitors should understand that they select a project type, language, styling approach, capabilities and application structure; the generator then creates the corresponding foundation and validates the output.

The page must:

1. Explain conditional generation in the first screen.
2. Show the product itself through a clear, credible terminal/configuration preview.
3. Demonstrate how selected and unselected capabilities affect dependencies, files and integrations.
4. Preserve evidence that the CLI is real: the existing video, chapter seeking, npm version/download information and validation story.
5. Present the available capabilities and templates accurately.
6. Feel like a distinctive developer tool, not a generic SaaS template or a decorative portfolio page.
7. Work naturally in light and dark themes and at desktop, tablet and mobile widths.
8. Preserve existing routes, links, metadata, structured data, npm data, video behavior and useful content while improving their hierarchy.

### Out of scope

- Rewriting the CLI generator or changing its generated-project behavior.
- Changing the npm package's supported options to fit a visual concept.
- Replacing the repository's SEO, JSON-LD, canonical, Open Graph, PWA or service-worker setup as part of a visual redesign.
- Adding a new UI framework or large animation dependency without a clear need.
- Treating a browser-side animation as if it ran a local npm command, installed packages or built a real project.

---

## 2. Current implementation baseline

The redesign is for the existing Next.js application, not a new app.

### Stack verified on this branch

- Next.js 16.3.3 with the App Router.
- React 19.2.8.
- JavaScript and JSX; keep this repository JavaScript-first.
- Tailwind CSS v4.3.3.
- Motion 13.1.1 via `motion/react`.
- Lenis 1.3.26.
- Redux Toolkit 2.12.0 and React Redux 9.3.0.
- Lucide React 1.37.0 and React Icons 5.7.0.
- ESLint 9.39.5.
- Existing shared `Container`, `Button`, `CliVideo`, logo, theme, Motion and npm-stat components.

Do not introduce TypeScript into this landing repository. Do not add dependencies just to recreate behavior that can be built with the current stack.

### Existing routes and behavior to preserve

- `src/app/page.js` currently fetches npm statistics server-side and passes the values into the page.
- `src/app/layout.js` owns metadata, canonical URL, Open Graph/Twitter metadata, icons, manifest, JSON-LD, theme providers and service-worker registration.
- `src/app/api/npm-stats/route.js` provides npm information used by the page.
- `src/data/media.js` is the source for the real CLI video path, poster and chapter timestamps.
- `src/components/shared/cli-video.js` uses the browser's native video controls, `preload="none"`, `playsInline`, a poster and chapter synchronization. Keep these behaviors.
- `src/components/shared/theme-toggle.js` and the existing provider setup own theme switching.
- The current content includes npm activity, the problem/comparison story, workflow, conditional generation, capabilities, project examples, shadcn setup, CLI video proof, validation, reliability, final CTA and footer. All useful product information must remain represented after the redesign.

### Source-of-truth rule

The landing page must not become a second, conflicting specification of CLI support. The published CLI behavior and the generator source define which choices, dependencies, files and integrations are valid.

At the time this document was prepared, the generator source was inspected in:

- `VishalChoudhary01/NextJS-Master-Setup/src/wizard/index.js`
- `VishalChoudhary01/NextJS-Master-Setup/src/packages/manifest.js`
- `VishalChoudhary01/NextJS-Master-Setup/src/cli/main.js`
- `VishalChoudhary01/NextJS-Master-Setup/src/validation/pipeline.js`

Re-check these files against the package version represented by the current landing-page video before building any interactive demo. The generator may evolve independently of this repository.

---

## 3. Brand direction

### Identity

Use the **Architectural Ink & Brass** direction: precise, modular, considered and technical, with a little personality. It should feel like a developer tool with a clear product identity.

The abstract open-framework mark communicates independent modules coming together to form a project foundation. Its negative space is intentional. It should not become a literal letter, generic cube, hexagon, orbit or code-bracket logo.

The static logo is the source of truth. Any animated or 3D treatment is a separate expressive use of the mark, not a replacement for the vector artwork.

Refer to [brand-identity.md](./brand-identity.md) for the brand-mark concept and asset integration notes. Test the mark at favicon sizes before replacing current production logo files or metadata.

### Palette

Use the following restrained warm palette. Brass is an accent, not a background colour for every component.

| Token | Value | Use |
|---|---|---|
| Antique brass | `#765300` | Primary accent on light surfaces |
| Pale brass | `#EBC45D` | Primary accent on dark surfaces |
| Brass mid | `#A17A27` | Brand artwork and secondary emphasis |
| Paper | `#FAF8F3` | Light page background |
| Paper surface | `#F1EEE6` | Light secondary surface |
| White surface | `#FFFFFF` | Light raised surface |
| Carbon | `#14130F` | Dark page background |
| Ink surface | `#1C1B17` | Dark raised surface |
| Dark elevated surface | `#25231D` | Dark secondary surface |
| Ink text | `#191A1D` | Primary light-theme text |
| Paper text | `#F2F0E9` | Primary dark-theme text |
| Light secondary text | `#5C5E60` | Secondary light-theme text |
| Dark secondary text | `#B6B1A4` | Secondary dark-theme text |
| Light border | `#D8D1C4` | Light-theme boundaries |
| Dark border | `#49453B` | Dark-theme boundaries |

Use neutral semantic status colours only where a real status is being communicated (success, warning or error). They are not additional brand accents and must not become decorative section colours.

**Do not introduce** orange, olive green, blue, purple, violet, teal or pink as brand colours. Avoid neon, rainbow gradients, glowing borders and large gold-filled panels.

### Typography

#### Section heading scale

All section-level headings (`h2`) share the Tailwind token `text-section-heading`, defined as `clamp(1.75rem, 3.05vw, 2.75rem)` (28–44px) with 1.08 line-height and -0.05em tracking. Apply this scale to every section heading except the hero `h1` and final CTA heading, which retain their dedicated display sizes. The scale is fluid across mobile, tablet and desktop so headings remain consistent without fixed breakpoint jumps. Use `BrandGradientText` only for intentional highlighted words or phrases; do not color an entire heading by default.


- **Instrument Sans:** wordmark applications, display text, headings, body copy, navigation and controls.
- **IBM Plex Mono:** CLI prompts, commands, file paths, version numbers, technical labels and code.

Use a clear hierarchy rather than many unrelated font sizes. Headings should be compact and confident; body copy should remain easy to scan. Use monospace selectively so technical details stand apart from explanatory copy.

The current global stylesheet uses Arial/Helvetica. Replace that default with the approved type system during the foundation phase, loading the fonts through the Next.js font setup and exposing them as CSS variables. Verify the actual production build can load the fonts; retain sensible system fallbacks.

### Radius

Use one consistent, restrained scale:

| Element | Radius |
|---|---:|
| Small labels and tiny markers | 2px |
| Icon containers | 3px |
| Buttons, inputs and compact controls | 4px |
| Small content cards | 5px |
| Panels and terminal windows | 6px |
| Large media containers | 8px |

Pill radius is reserved for genuinely pill-shaped functional status labels. Do not turn all buttons, tags, controls and cards into pills. Buttons and CTAs should have a smaller radius than their containing panels.

### Spacing

Spacing is content-led, not an artificial empty-space system.

- Related inline elements: 8–12px.
- Component groups: 16–24px.
- Content groups: 24–40px.
- Desktop section separation: usually 64–88px.
- Mobile section separation: usually 40–56px.

Use responsive page gutters and content-led widths. Do not treat a 1280px maximum width as a global constraint; sections and the hero terminal may use wider or asymmetric layouts where the content requires it. Avoid fixed-height text areas and excessive blank space between related content.

### Surfaces and decoration

- Prefer clear page/surface/border hierarchy over stacked glass cards.
- Use shadows sparingly and only to establish real elevation.
- Avoid generic dot grids, visible decorative code panels, random floating cards and repeated card grids with no information hierarchy.
- The existing hero dot-grid treatment is not part of the new visual direction; replace it with a subtle, original modular/architectural treatment only if it improves the composition.
- Use original vector geometry or a purposeful abstract brand asset where it adds meaning. Images should be used as section or element backgrounds only when they contribute to the content; never add stock imagery as filler.
- Keep text, CTAs and functional controls visually dominant over artwork.

---

## 4. Page structure and visual direction

The full page should read as one connected product story. Keep the following order unless implementation review finds a concrete content or technical reason to adjust it.

### 4.1 Header

**Purpose:** Make the product and main actions immediately available without making the header visually heavy.

**Desktop**
- Brand mark and wordmark at the left.
- Primary in-page navigation: Product, How it works, Capabilities and CLI demo.
- External resource links for GitHub, npm and documentation where available.
- Theme control.
- One clear primary CTA: **Create a project**.

**Tablet**
- Keep the brand and primary action visible.
- Collapse lower-priority links before the layout becomes cramped.

**Mobile**
- Compact brand lockup, theme control and accessible menu trigger.
- Menu items remain real links with visible focus and an obvious close action.
- Do not rely on hover.

Keep anchor targets stable and meaningful: `#hero-heading`, `#workflow-heading`, `#capabilities-heading`, `#cli-demo-heading` and `#get-started` (or equivalent IDs updated together with the navigation data).

### 4.2 Hero

**Purpose:** Explain the choose-first generator and let visitors read a convincing, continuous CLI transcript without turning the hero into a second configuration form.

**Eyebrow:** `A CHOOSE-FIRST NEXT.JS GENERATOR`

**Primary headline direction:**

> Start with the Next.js stack your project needs.

**Supporting copy direction:** Choose a project type, language, styling approach and the capabilities you want. NextJS Master assembles the matching dependencies and architecture, then validates the generated project before it reaches your destination.

**Actions**
- Primary: **Explore the CLI** — focus/scroll to the hero terminal (`#hero-terminal`).
- Secondary: **Watch a real run** — jump to the existing real CLI recording (`#real-run-title`).
- Do not add a separate copy-command panel beside the terminal. The canonical command belongs inside the terminal transcript and may have its own copy control there.

**Canonical terminal-preview command:**

`npx nextjs-master-setup@latest`

Use the no-argument command so the real `Project name` question appears. The real CLI also accepts a project-name argument, but that path intentionally skips the name prompt and is not the walkthrough path.

**Desktop composition**
- Full-width editorial layout with content on the left and one continuous terminal transcript on the right. Use a flexible asymmetric grid with roughly 44% of the usable desktop width for the copy and the remaining width for the terminal; do not use a fixed 5/7 or 7/5 template.
- Give the text column a generous 500–680px working width so the headline and paragraph do not feel compressed.
- The terminal owns the visual weight, uses the available right-side width and reaches the viewport's right composition edge at desktop.
- The terminal is selectable, semantic DOM text, never a raster image or WebGL canvas.
- Continuously type the actual setup command, replay representative prompt answers and validation output, then type the CLI's follow-up commands. Do not show interactive option cards or input controls in this hero terminal.
- Keep a fixed-height internal viewport. The transcript keeps each command/prompt row mounted while it types and when it becomes static. A single Motion spring follows the new content height as the next row is appended; manual scrolling suspends the spring until the visitor returns near the bottom. Reduced-motion visitors receive the complete static transcript.
- Keep its black/Carbon surface opaque enough to protect prompt contrast. No artwork or image sits behind the terminal; its opaque surface is the only visual layer in that column.

**Mobile order**
1. Eyebrow, headline and supporting copy.
2. Primary and secondary actions.
3. Full-width terminal below the copy.
4. No background art on mobile; keep the copy and terminal on the theme surface.

**Hero visual asset placement — no hidden layers**
- L0 / section surface: theme tokens only. Light theme uses warm paper; dark theme uses Ink/Carbon.
- L1 / copy and controls: eyebrow, headline, explanation, actions and workflow rail sit directly on the section surface.
- L2 / product interface: the auto-running terminal occupies the right column with its own opaque near-black surface. Commands and output remain selectable semantic HTML.

Do not place a photograph, SVG, WebGL canvas, texture or glow behind the terminal. If the composition needs more depth, solve it with spacing, alignment, typography and the terminal’s own edge/shadow treatment—not an obscured artifact.

**Free image asset policy**
- Pexels and Unsplash are acceptable sources for a standard free asset. Verify the individual photo page says it is free under the platform's standard license; exclude Unsplash+ or other paid-only assets.
- Download and self-host the selected asset; do not hotlink the source URL in the production page.
- Store the optimized, responsive asset under `public/images/hero/` (for example, `hero-material.webp` or AVIF). Preserve the original source page URL, creator/photographer, license, retrieval date and any attribution requirement in the asset note before shipping.
- Keep the image as a low-contrast atmospheric layer. The image must not become the main product explanation or reduce text/terminal contrast.
- If no genuinely suitable image is found, ship the designed gradient + SVG/WebGL composition without a photo. Do not substitute a generic laptop/developer stock photograph.

**Motion**
- Reveal the eyebrow, headline, supporting copy, action row and workflow rail once with a restrained 45–110ms stagger and a 10–14px vertical offset.
- Bring the terminal in separately with a small opacity/vertical transition; do not parallax or animate its dimensions.
- Keep the terminal’s typed replay as the primary continuous motion. Do not add a background scene or decorative loop.
- Under reduced motion, show the copy immediately and use the existing static terminal transcript.

### 4.3 Product proof / npm trust

Keep one compact npm trust strip directly below the hero. Use the actual npm wordmark, package name, current published version, one download signal for the last seven days and a direct package link. Keep everything on one calm line at desktop sizes; let the content wrap naturally on mobile. Do not use three period metrics or oversized statistic cards.

Use the server-fetched `getNpmStats` result already loaded by the page and pass its version/download count into the section. Do not make a second client request for data the page already has. Format large counts compactly for display while retaining the full count in the accessible label/title. If the API returns no version or download count, omit that value or show a neutral unavailable message. Never hardcode download counts, package versions or release claims.

### 4.4 Problem and comparison

Keep the problem explanation and the product comparison as adjacent but distinct sections.

**Problem section:** show one typical manual cleanup path between creating a fresh app and beginning product work:

1. Remove dependencies the project will not use.
2. Delete starter files, examples and boilerplate that are not needed.
3. Adjust scripts, aliases and providers to match the intended stack.
4. Start building once the foundation fits the project.

Use one connected CSS process diagram with restrained line connectors and simple icons. Keep the first three steps neutral; give the final "Start building" outcome a restrained brass accent. It is an explanatory illustration, not a live task tracker. Reveal the sequence once on entering the viewport; do not auto-cycle statuses, animate a fake progress value, or loop a travelling particle.

**Comparison section:** retain the side-by-side manual setup versus NextJS Master explanation. Make the product distinction clear: define requirements first, generate only the selected dependencies and architecture, validate, then begin. Avoid duplicating the cleanup diagram or implying that every conventional starter behaves identically.

### 4.5 Workflow explanation — illustrative three-phase progression

Keep the generator's process explanation compact and distinct from the interactive terminal. The section has three factual phases:

1. **Define the project.** Collect the project type, language, package manager, styling, code-quality path and capabilities.
2. **Generate in staging.** Scaffold the selected Next.js architecture, write the selected files and install the matching dependencies in a temporary staging project.
3. **Validate and promote.** Check generated files/imports, run the build and applicable optional checks, then promote only after the required checks pass.

#### Required progress visual behavior

- Use one connected three-phase rail, not three unrelated cards.
- The sequence auto-plays once when it enters the viewport. It must not restart or loop as the visitor scrolls.
- The connector fills toward each newly active phase.
- The active square marker receives a one-pass brass outline trace: the border draws clockwise around the square during the active phase, rather than spinning as a ring. When the phase completes, the full outline remains visible.
- As a phase completes in this **illustrative explainer only**, its number transitions to a checkmark without changing marker dimensions.
- Trigger the AnimateIcons phase icon automatically with its ref `startAnimation()` when its phase becomes active, then call `stopAnimation()` on phase exit. Do not pass `isAnimated={false}` to a controlled icon; future and completed icons remain calm.
- Completed, active and future states must remain distinguishable in both themes.
- Mobile changes the connector to a vertical rail and keeps every label readable.
- Add the visible qualifier “Illustrative sequence — not a live CLI run.” Do not use percentages, terminal-success language or a fabricated build result.

**Truthfulness rule:** this animation explains the order of the generator's phases. It is not a progress report about work happening on the visitor's device. Actual generation/validation outcomes are shown only by a real run or a clearly labelled recorded example.

### 4.6 What shapes the output — merged explanatory section

**Purpose:** Explain how choices change the generated architecture without adding another configurator.

Merge the useful conditional-generation and capability content into the single **What shapes the output** section defined in §18. Show static, source-backed cause/effect examples such as:

- Motion selected: the dependency is included and the matching integration is generated.
- Motion not selected: its dependency and integration are omitted; no unused import remains.
- Tailwind CSS v4 versus Global CSS: show the actual difference in style files and the conditional shadcn path.
- JavaScript versus TypeScript: show the corresponding output extensions.
- A selected provider/state/form capability: show only its real package, provider/configuration and generated-file consequences.

Keep the examples explanatory, not editable. Do not render Yes/No controls, category tabs, option chips or a second wizard. All claims and output names must match the versioned CLI snapshot and generator source.

### 4.7 Capability information — content merged into What shapes the output

Retain the supported categories as content in the merged section: Build (JavaScript, TypeScript, Tailwind CSS v4, Global CSS); State (Redux Toolkit, Zustand, TanStack React Query); Experience (Motion, Lenis, Theme); Forms (React Hook Form, Zod); UI (shadcn/ui, React Icons, Lucide React).

Explain what each capability changes. Do not imply every option is enabled simultaneously or display a selector/navigation rail.

### 4.8 Real configurations — one compact output workspace

**Purpose:** show three genuinely different project shapes through source-backed output evidence, without creating another configurator or making the visitor read three repeated specification cards.

**Section copy**

- Eyebrow: **REAL CONFIGURATIONS**
- Heading: **One generator. Three project-shaped foundations.**
- Supporting sentence: “Versioned examples of the files and options written for three common project shapes.”
- Do not add a second paragraph in a separate right-hand column.

**Content hierarchy**

- Make **Landing Page** the primary example. Keep its existing headline: “Build each selected section as its own component.”
- Use one concise explanatory sentence: “Hero, Features and CTA are generated as separate sections and composed from the app page.”
- Present the three useful configuration facts on one line: **TypeScript · Tailwind CSS v4 · ESLint**. Do not repeat “Structure” as metadata; the file tree demonstrates it.
- Preserve selected options without a large chip cloud. Group the content as **Sections:** Hero, Features, CTA; then **Also selected:** Navbar, Motion, Lenis, Theme, React Icons, React Compiler and tailwind-merge.
- Show a curated, readable file-tree excerpt of **nine existing paths** from the Landing Page example. Include the app entry/layout/providers, shared Navbar, Motion and Lenis integrations, and the three selected section entry points. Build this excerpt only by selecting paths already present in `examples[0].paths`; do not add placeholder files or change the full source data.
- Label the preview **Representative generated paths** and identify the snapshot version using the existing `generatorSnapshot.packageVersion`. Do not call it a live run.
- Keep **Website** and **Dashboard** as two supporting summaries. Each gets its project type, one factual sentence, a compact inline language/styling/quality line, its selected pages or features, and no more than three representative paths drawn from its own `paths` array. Do not repeat long paragraphs, three-cell metadata grids or separate option-chip lists.

**Layout and layering**

- Use a quiet, full-width, theme-aware section surface. No diagonal rules, repeating line field, radial grid, topographic overlay, stock photo or replacement decorative artwork.
- Place the heading and one-sentence introduction above a single centered **output workspace**.
- The workspace is one restrained, theme-aware raised surface with a fine border and 4px radius. Do not turn every content group into another bordered card.
- Desktop: use one asymmetrical two-column workspace. The concise Landing Page summary occupies the narrower left side; the actual file-tree excerpt occupies the wider right side. Separate them with spacing and one quiet divider rather than nested cards.
- Place Website and Dashboard together in a shallow supporting band at the bottom of the same workspace. A single divider separates this band from the primary example; a quiet vertical divider separates the two summaries.
- The curated file tree is the only branching visual. Its actual hierarchy, indentation and folder/file distinction provide the structure that the removed background pattern was trying to suggest.
- Use theme tokens for section and workspace surfaces, borders, foreground and muted labels. Keep preview content on a stable opaque surface; do not use frosted glass, translucent copy overlays or background imagery here.
- Keep all content within the existing responsive page gutters. Do not force fixed heights or nested scrolling to make the workspace appear shorter.

**Responsive behavior**

- Desktop: retain the summary/tree split and two-column supporting band.
- Tablet: stack the Landing Page summary above the file tree; keep Website and Dashboard side by side only while both summaries have comfortable width.
- Mobile: stack summary, file tree, Website and Dashboard in that reading order. Use compact metadata lines and natural text wrapping; no horizontal scrolling, sticky elements or nested scroll areas.

**Truthfulness and scope**

- Use only the current `examples` and `generatorSnapshot` data. Keep package version, project-specific selections and file paths accurate.
- Keep this section static and explanatory. No tabs, selector buttons, carousel, filters, wizard, editable configuration, fake generation state or new project types.
- The curated preview must be a subset of the example data; never imply that it lists the full output. Supporting paths must exist in their corresponding example's data.
- During implementation, remove the `project-examples-art` element and its desktop/mobile CSS rules rather than replacing them with a different decorative pattern. Use Tailwind utilities for section layout and surface treatment; do not add section-specific rules to `globals.css`.

### 4.9 shadcn/ui / UI primitives specimen

Keep shadcn conditional: it is offered only with Tailwind CSS v4; the Global CSS path skips the prompt.

- Retain all six actual DOM specimens: Button, Card, Input, Label, Separator and Skeleton.
- Use an editorial header, then a desktop two-column composition: compact configuration rail left, specimen workspace right. The workspace uses two columns at tablet/desktop and one readable column on narrow phones.
- The configuration rail retains the Tailwind condition, optional setup note, initial Button + Card selection, shared `clsx` / `tailwind-merge` dependencies and all three shared file mappings with explanations.
- Each specimen retains its name, purpose, static preview and real source path. Place the preview on a distinct theme-aware inset surface, with the path beneath in compact monospace.
- Keep Button's `class-variance-authority` and `@radix-ui/react-slot` dependencies and Separator's `@radix-ui/react-separator` dependency in a separate conditional-dependency footer. Card, Input, Label and Skeleton add no component-specific runtime package.
- Use original CSS-only brass/graphite geometry at the perimeter and negative space. No grid beneath copy, no stock image, no veil across content. Near-opaque theme-aware surfaces protect configuration, previews and source paths.
- Reveal the specimen composition once with a short child stagger. No tabs, selector controls, editable demo form, fake Save action, sticky panel, parallax or scroll-scrubbed motion. Reduced-motion mode is static.
- Generated extensions follow the selected JavaScript or TypeScript language. Keep every dependency and file claim grounded in the current generator schema.

### 4.10 Real CLI video and chapter navigation

This is the **Watch** experience and must use the existing real recording.

Preserve:
- Video source: `/video/nextjs-master-setup.mp4`.
- Existing poster from `src/data/media.js`.
- Native browser video controls.
- `preload="none"`, `playsInline` and poster-first loading.
- Current-time chapter synchronization and chapter seek behavior.
- No autoplay and no custom fake playback controls.

Keep these chapter times from `src/data/media.js`:

| Time | Chapter |
|---:|---|
| 00:00 | Run the command |
| 00:08 | Choose your project type |
| 00:11 | Pick your package manager |
| 00:18 | Configure the stack |
| 01:15 | Install selected dependencies |
| 03:21 | Generate & validate the project |
| 04:57 | Build the generated app |
| 06:44 | See the generated app architecture |

**Desktop:** chapter list and trust details occupy the narrower column; video occupies the larger column.

**Tablet:** video first, followed by a compact horizontal chapter strip.

**Mobile:** full-width 16:9 video first, followed by a horizontally scrollable chapter strip with readable tap targets. Do not make users scroll through a long vertical list before they can reach the video.

If the recording changes, update the source timestamps and design content from the recording itself. Never invent timestamps.

**Background direction — cinematic monitor ambience**

- The old terminal-coordinate wallpaper, including its repeating horizontal/vertical grid and diagonal brass trace, has been removed because it competed with the actual recording.
- The existing Carbon/Ink section surface remains the base. Behind the media composition, the implementation adds a **soft-focus monitor ambience**: one broad, low-opacity antique-brass light bloom positioned around the large video area, a second much weaker warm-graphite haze near the lower edge, and a very soft dark vignette toward the viewport edges.
- The light should feel like reflected monitor light in a dark studio, not a spotlight object. Use wide radial falloffs with no visible ellipse boundary, hard rings, beams, streaks, lens flares, diagonal planes, grid, coordinate marks, scanlines, text or simulated terminal UI.
- Keep the strongest bloom behind the video column, around its outer negative space. Fade it before the chapter rail so chapter labels remain calm and high-contrast. Never place an overlay or background artwork over the video pixels.
- Keep the palette inside Carbon, warm graphite and muted Antique Brass. Avoid saturated cyan/blue, purple, neon, green or pink.
- The background is implemented with CSS radial gradients as Tailwind CSS v4 arbitrary background utilities in JSX. No new image, SVG, stock photo or noise asset was added. The gradient stays static after its one-time entry; no parallax, cursor tracking, scroll-scrub or looping glow.
- At tablet/mobile widths, reposition the glow behind the video’s upper/central area and reduce its strength so it does not muddy the chapter list below. Keep all decorative layers full-bleed, pointer-inert and `aria-hidden`.

**Styling and motion ownership**

- The proof-specific `.proof-terminal-art` rule has been removed from `src/app/globals.css`; the background gradient stack now lives in `ProofSection` as Tailwind utilities. No replacement proof-specific CSS selectors or keyframes were added.
- Keep the shared `.brand-dark-section` token scope; it is a shared Carbon theme utility, not recording-section artwork.
- The section layout, borders, surfaces, spacing and responsive adjustments remain Tailwind CSS v4 utilities in JSX.
- The ambient layer fades in once through Motion (opacity only; reduced motion renders it immediately), then remains still. The video, chapter progress, chapter timestamps and media controls do not animate.

### 4.11 Validated output and reliability — a clear path, explicit gates, honest recovery

**Purpose:** show why generated output is safe to move into the requested destination, what is always checked, what depends on the chosen configuration, and what the CLI preserves when a run cannot finish.

**Source of truth**

The section is audited against `VishalChoudhary01/NextJS-Master-Setup`, package `0.4.2`, source commit `57365529bf3887129d814f1a00d63b37e27e2ea8`. Keep every label, command and recovery outcome aligned with this versioned source.

**Section copy**

- Eyebrow: **VALIDATION AND RECOVERY · SOURCE AUDITED**
- Heading: **Validate the foundation before promotion.**
- Supporting copy: “Each project is built in temporary staging, checked against its selected architecture, and moved to the requested destination only after the production build and applicable quality gates pass.”
- Do not add a second explanatory paragraph or a fabricated “passed” result.

**Content hierarchy**

1. **Execution path — four grouped moments**
   - **01 · Preflight and staging:** collect configuration, run preflight checks, reject an existing destination, then create temporary staging under the operating system's temp directory.
   - **02 · Generate and resolve:** scaffold the selected Next.js application in staging, resolve selected packages/configuration and write the chosen architecture.
   - **03 · Install and inspect:** install dependencies once; verify every selected dependency and dev dependency; check import declarations, local aliases, required/disabled files and configuration consistency.
   - **04 · Build and applicable checks:** run the Next.js production build for every project. Run TypeScript and the selected code-quality path only when their conditions apply.
2. **Conditional gates — make the always-on rule distinct from optional checks**
   - **Always:** Next.js production build.
   - **TypeScript projects:** `tsc --noEmit`.
   - **ESLint selected:** run the generated project's lint script.
   - **Biome selected:** run the Biome fix pass, then the generated project's lint script.
   - **Code quality set to None:** run neither ESLint nor Biome.
   - Never imply that TypeScript, ESLint and Biome all run together.
3. **Promotion rule — one explicit outcome**
   - Copy: **Only after every applicable check succeeds does the CLI move the staged project to the requested destination.**
   - Keep the destination move as a separate final band after the four execution moments and conditional-gate explanation. Do not present it as another validation command.
4. **Failure and recovery — three precise scenarios**
   - **Generation or validation fails:** staging cleanup is attempted on a best-effort basis. Unvalidated output is not promoted and the requested destination is not populated with a partial project.
   - **The run is interrupted:** on SIGINT/SIGTERM, the CLI tries to stop the active child process and best-effort remove staging.
   - **The final move fails after validation:** preserve the complete validated project in staging and print its location plus a manual move command. Do not delete valid work or describe it as a validation failure.

**Layout and layering**

- Remove the full-section blueprint artwork and the topographic contour SVG from this section. Remove every diagonal, vertical and repeating horizontal line, including any linework used as background decoration. Do not add routes, arrows, nodes, grids, contour lines, coordinate marks, photographs or a second diagram behind the content.
- Give the section a **quiet tactile paper-grain background** so it does not become a blank flat block:
  - The section now uses one original, product-owned, seamless SVG tile at `public/brand/artwork/validation-paper-grain.svg`.
  - The tile is made only from irregularly spaced, very small, low-contrast paper/fiber speckles with varied size and opacity. The distribution must feel naturally random, not a dot matrix. No strokes, dashes, directional scratches, paths, lines, grids, geometric planes, contour rings or recognizable objects.
  - The committed tile uses a 480×480 viewBox so repetition is subdued at desktop and mobile widths. Marks remain sparse enough to be noticed only in open background, not read as content.
  - Final effective texture contrast should be about 5–7% on Paper and 3–5% on Carbon/Ink. Use a warmer neutral graphite tone for light mode and a restrained pale warm-grey tone for dark mode; brass is not used as a repeated texture mark.
- Add one **broad diffuse light falloff** behind the workspace as a separate Tailwind background utility layer. Keep it off-centre toward the right side of the section and use a very restrained Antique Brass tint on Paper (about 4–6% at its strongest point) and Pale Brass on Carbon/Ink (about 2–4%). It must fade smoothly with no visible ellipse edge, radial rings or hard boundary. This is ambient tonal depth, not a visible spotlight or glow object.
- Layer order: theme-aware Paper/Carbon base; static full-bleed grain; one static diffuse light falloff; then the content container and opaque validation workspace. Texture and light layers are absolute, pointer-inert and `aria-hidden`; all meaningful information remains in semantic content.
- Keep the heading outside the workspace with a clear left alignment and readable copy width.
- Below the heading, use one unified validation workspace with an **execution-path band** across its full width. At desktop, show four evenly weighted columns; each step contains its index, a small AnimateIcons Lucide icon, a short title and its source-backed explanation. Icons animate on hover only. Use only restrained internal separators; no decorative connector crossing the content.
- Beneath the execution path, split the workspace into two editorial columns: **Conditional gates** and **Failure and recovery**. The gates side distinguishes the always-on production build from the conditional code-quality cases. The recovery side presents the three failure scenarios as concise rows with trigger and actual CLI response.
- Put the **Promote only after validation** statement in one full-width footer band, visually connected to the workspace but clearly separated from the failure states.
- Use one outer surface with subtle internal dividers. Do not create an individual bordered card for every step or recovery item; do not use a dashboard/card grid.
- Keep the workspace surfaces fully opaque and theme-aware so the texture remains behind, never beneath, body copy. No frosted glass or translucent copy overlays. Use the brand's existing 4px corner treatment and quiet brass only for small labels and the promotion rule.
- The texture URL, repeat size, opacity, radial background utility, positioning, responsive behavior, spacing, borders and surface styling are implemented with Tailwind CSS v4 utilities in JSX. No section-specific selectors are added to `globals.css`; the SVG remains a standalone background asset.

**Responsive behavior**

- Desktop: four execution columns in one row; conditional gates and recovery sit side by side below.
- Tablet: execution path becomes a 2×2 grid; conditional gates and recovery stack when the available width would make either text column cramped.
- Mobile: four execution moments become one ordered vertical list; gates and recovery remain fully expanded in reading order; the promotion rule follows them. No horizontal scrolling, nested scroll areas, fixed-height panels or hover-only content.

**Motion**

- Reveal the heading once with a short opacity/6px settle.
- Reveal the execution-path workspace as one composition; step content follows with a restrained 45–60ms stagger.
- Reveal the conditional-gate rows and recovery rows once in reading order. Movement stays within 4–6px with short opacity transitions.
- Use the installed `@animateicons/react/lucide` icons for the four execution moments. Hovering anywhere on an execution moment triggers its icon's path-level animation through `useIconHover`; the icon does not autoplay on reveal and is disabled when reduced motion is requested. No animated checkmarks, spinner, shimmer, percentage counter, progress fill, terminal typing, fake build output, automatic “passed” state or scroll-scrub.
- Reduced motion renders every item immediately with no stagger or movement.

**Implementation status — 15 December 2026**

- The seamless micro-speckle asset is committed at `public/brand/artwork/validation-paper-grain.svg`; it contains only irregular, low-contrast circles and no directional or geometric marks.
- `validation-section.js` applies the static grain and diffuse radial falloff through Tailwind utilities. `globals.css` no longer contains the validation blueprint artwork rules.
- `validation-pipeline.js` now presents the four audited execution moments, the always-on production build, conditional checks, the three recovery outcomes and the separate promotion rule inside one opaque workspace.
- `validation-step.js` uses the project's installed AnimateIcons Lucide package and `useIconHover` so the whole execution moment triggers its path-level hover motion; animation is disabled when reduced motion is requested.

**Truthfulness and implementation constraints**

- The integrity check verifies generated-project structure/configuration. Do not call it a full application test suite.
- Cleanup is best-effort; do not promise that temporary staging is always removed.
- A failed final move after successful validation preserves the valid staging project. Make this distinct from a failed validation.
- This is explanatory product documentation, not a live run. Never label any stage as currently running or passed.
- Implement section layout, backgrounds, borders, responsive behavior and spacing with Tailwind CSS v4 utilities in JSX. Keep the Motion behavior in the existing Motion components. Remove the validation-specific selectors from `globals.css`; do not add replacement section CSS.
- Keep the complete content available without animation and ensure light/dark contrast for every label, divider and state.

### 4.12 npm package trust strip — one location only

The single npm trust strip belongs directly below the hero. Do not create a second npm activity section later in the page. Reuse the server-fetched stats already supplied to the page: package mark/name, version, one last-seven-days download count and package link. Keep loading/available/unavailable states compact and avoid fabricated historical activity or duplicate polling.

### 4.13 Final CTA

Use a focused closing section on Carbon with restrained pale-brass accents.

**Headline:** Start with the project you actually need.

**Copy:** Choose the stack, capabilities and structure. Generate a focused Next.js foundation, then spend your time building what makes the project yours.

Include:
- The canonical, selectable and copyable command: `npx nextjs-master-setup@latest`.
- One clickable npm package lockup using the official `SiNpm` mark, package name, optional version and optional last-seven-days download count.
- A terminal-style command panel with a one-time token reveal and real clipboard action.
- A restrained one-time assembly of the existing six-piece brand framework in Motion SVG.

The final CTA may use a short, meaningful command/copy interaction, but it must not become a fake install demo, large 3D/WebGL illustration or another statistics-card section. Its detailed animation, reduced-motion, responsive and Tailwind/Motion-only rules are defined in the Final CTA contract later in this document.

### 4.14 Footer

Keep the existing shared `Logo` component as the only brand mark; the logo identity will be updated separately. Do not redraw it, turn the footer illustration into a logo, or treat the illustration as a candidate symbol.

Give the footer a distinct closing composition using one wide, asymmetrical architectural structure study. It is decorative environmental artwork—not a badge, monogram, emblem or lockup. Keep the existing Product, Resources and Community destinations, MIT/license information and back-to-top control. Do not add an email form, social links, stock image, grid wallpaper or repeated CTA artwork.

---

## 5. CLI experience: Replay, Watch and Create

The three visitor experiences have separate responsibilities. The hero is a CLI replay, the video is a real recorded run, and project creation happens locally on the visitor's machine.

### Replay — the hero CLI transcript

This is the only terminal-style presentation on the page. It is a browser-side, source-backed replay of the CLI's prompts, commands and illustrative output. It is not a shell and it does not run npm.

- Keep the command/output sequence in the same hero terminal.
- Keep its viewport fixed-height and internally scrollable; manual scroll must not be fought by auto-follow.
- Do not expose a second browser wizard with selectable project-type, language, capability or template controls below the hero.
- Use the versioned CLI snapshot only to keep the transcript and static examples accurate.
- Never claim a real file write, install, validation or build result unless produced by an actual execution.

### Watch — real recording

Use the existing `CliVideo` player and real chapter timestamps. It is the evidence of a real CLI run, not a browser-executed shell or a fabricated synchronized transcript.

### Create — run locally

Show the canonical npm command and a copy action. The visitor runs it in their own terminal. The website cannot start an arbitrary npm installation on the visitor's computer.

## 6. Responsive behavior

Design and test at representative widths:

| Class | Viewport examples | Main behavior |
|---|---|---|
| Small mobile | 360px, 390px | Single column, natural wrapping, compact menu |
| Large mobile | 430px | Single column with more breathing room |
| Tablet | 768px | Reflow section grids; keep controls and text readable |
| Small desktop | 1024px | Desktop navigation and two-column sections only where they fit comfortably |
| Desktop | 1280px, 1440px | Full container and intended two-column compositions |

### Mobile sizing rules

- Let text, chips, tags, buttons and controls size to their content where appropriate.
- Use `flex-wrap`, intrinsic widths and sensible alignment; do not add `flex: 1` to small content-sized controls merely to fill a row.
- Avoid fixed heights on text containers and avoid truncation of important descriptions.
- Full-width primary CTAs are allowed where they create a clear action hierarchy; secondary controls should remain content-sized where practical.
- Keep intentional horizontal scrolling limited to controls such as capability tabs, chapter strips and long terminal commands.
- Do not allow page-level horizontal overflow.
- Stack media and related controls in a clear order; do not shrink the CLI video to make room for chapters beside it on mobile.

### Tablet behavior

Do not treat tablet as a scaled desktop. Reorder or stack content where necessary. The hero preview, CLI chapter list, capability navigation and project examples must remain usable without cramped side-by-side columns.

---

## 7. Motion and interaction principles

Use the existing `motion/react` dependency for purposeful interaction and reveal transitions.

- Prefer short, restrained transitions: about 150–220ms for control feedback and 300–550ms for larger content entrances.
- Use small changes in opacity, position, border or fill rather than large bouncing or overshooting motions.
- Avoid constant rotation, perpetual shimmer or animation that competes with reading.
- Keep motion consistent across the page.
- Use `useReducedMotion` and provide an equally complete static state.
- Pause expensive or continuous visual work when it is not visible.
- No important information may exist only on hover.
- The Behind the generator rail is a clearly labelled illustration: drive its connector, active marker and number-to-check transitions from its own one-time sequence state. Any indicator that claims to represent a real CLI operation must be driven by actual operation events.
- A modular hero illustration may assemble selected modules when configuration changes, then settle. It should not rotate continuously while idle.
- If a 3D/WebGL scene is eventually justified, lazy-load it, keep an SVG/static fallback, respect reduced motion and avoid heavy post-processing.

Animate icons selectively for meaningful state changes such as copy success, theme switching, play/pause or an actual completion state. Do not animate every icon.

---

## 8. Accessibility and quality requirements

Target WCAG 2.2 AA.

- Normal text contrast: at least 4.5:1.
- Large text and meaningful non-text controls: at least 3:1 where the criterion applies.
- Visible keyboard focus on links, buttons, tabs, menu controls and interactive preview options.
- Logical heading order and semantic sections.
- Accessible names for icon-only controls.
- Use real buttons for actions and links for navigation.
- Ensure interactive previews can be used by keyboard and touch.
- Do not rely on colour alone to communicate active, selected, completed or error states.
- Announce meaningful selection/result changes with appropriate accessible status semantics; do not announce every animation frame or typed character.
- Video remains operable through native controls and chapter controls are accessible.
- Support 200% browser zoom without hiding content or forcing page-level horizontal scroll.
- Respect reduced motion.
- Decorative artwork must be hidden from assistive technology when it provides no content.

Verify text and control contrast in both light and dark themes. Brass combinations must be tested, not assumed to pass.

---

## 9. Implementation guidance

### General rules

1. Keep the current App Router and JavaScript conventions.
2. Preserve the existing useful component boundaries and shared primitives.
3. Refactor only where the new design requires it; do not rewrite every section just for naming consistency.
4. Keep repeated data in data modules instead of duplicating arrays in multiple components.
5. Keep the hero preview separate from the real CLI video.
6. Use semantic CSS variables for the light/dark palette. Update the current Cobalt/Amber/Teal legacy tokens rather than layering a second contradictory palette on top of them.
7. Keep SEO, metadata, JSON-LD, canonical URLs, PWA, npm API and service-worker functionality intact.
8. Prefer existing dependencies. Do not add Three.js or another visual library without a measured reason.
9. Preserve loading/error states for live data and native video controls.
10. Build and lint after each coherent implementation phase.

### Suggested implementation areas

Work within the established structure first:

- `src/app/globals.css` — semantic light/dark tokens, typography variables, base styles and responsive primitives.
- `src/app/layout.js` — font loading only where required; preserve metadata, providers and current registrations.
- `src/data/navigation.js` — new navigation labels and stable section anchors.
- `src/data/media.js` — existing video metadata and chapter timestamps remain the source.
- `src/sections/header/` — desktop and mobile navigation.
- `src/sections/hero/` — hero copy, shared command and honest interactive preview.
- `src/sections/workflow/` — connected product workflow and true progress states.
- `src/sections/conditional-generation/` — functional selected/unselected consequences.
- `src/sections/capabilities/` — category navigation and capability details.
- `src/sections/project-examples/` — landing, website and dashboard examples.
- `src/sections/shadcn/` — conditional Tailwind-only shadcn story.
- `src/sections/proof/` and `src/components/shared/cli-video.js` — real recording and responsive chapter navigation.
- `src/sections/validation/` and `src/sections/reliability/` — real validation and reliability story.
- `src/sections/npm-activity/` — preserve existing live npm activity.
- `src/sections/final-cta/` and `src/sections/footer/` — final action and useful links.

If the preview schema becomes substantial, keep its versioned data in a dedicated `src/data/cli-preview/` area. Do not create layers of abstractions for a single simple display.

### Existing global-style cleanup

The current `src/app/globals.css` contains a Cobalt/Amber/Teal semantic palette, Arial as the body font, a generic hero dot grid and legacy radius tokens. The redesign should reconcile these in one coherent token system:

- Replace brand-primary/decision/verified colour assignments with the approved semantic Ink & Brass tokens.
- Keep semantic status roles distinct from brand colours.
- Set Instrument Sans as the UI/body family and IBM Plex Mono for technical content.
- Remove the generic hero dot-grid treatment from the new hero.
- Apply the documented restrained radius scale consistently.
- Preserve the existing smooth theme transition and reduced-motion behavior, adjusting only where needed.

Do not leave unused legacy colour tokens that can accidentally reappear in newly built sections.

---

## 10. Implementation sequence

Implement in deliberate, reviewable phases. Do not start by rewriting the entire page in one component.

### Phase 0 — Audit and baseline

- Confirm the branch and working tree.
- Run the existing app locally.
- Record current section order, live npm behavior, video behavior, theme behavior and responsive issues.
- Confirm current published CLI version and compare its wizard/manifest with the preview requirements.
- Identify existing logo assets and current component usage before replacing anything.

### Phase 1 — Foundations

- Add the semantic Ink & Brass light/dark tokens.
- Load Instrument Sans and IBM Plex Mono.
- Apply the radius, spacing, border and type hierarchy.
- Update shared button, container, navigation and theme styles without losing functionality.
- Verify the theme does not flash or break hydration.

### Phase 2 — Header and hero

- Build the responsive header and accessible mobile menu.
- Recompose the hero with the agreed headline and copy.
- Use one canonical install command.
- Rebuild the hero configuration preview and label it honestly.
- Remove the generic grid treatment.
- Check both themes and mobile order before moving on.

### Phase 3 — Product story

- Recompose problem/comparison.
- Build the connected workflow progress visual.
- Make the conditional-generation control update meaningful consequences.
- Reorganize capabilities and project templates from the real data.
- Retain the conditional shadcn path.

### Phase 4 — Proof and trust

- Refine the existing real CLI video section and responsive chapters.
- Preserve live npm activity and version/download data.
- Rework validation/reliability to reflect the real generator pipeline.
- Finish CTA and footer.

### Phase 5 — Motion, responsive and accessibility

- Add purposeful Motion transitions.
- Add any optional SVG/brand assembly treatment with a static fallback.
- Verify keyboard, touch, focus, contrast, reduced motion and zoom.
- Check all representative viewport widths and correct any overflow, stretching or clipping.

### Phase 6 — Verification

Use the repository's existing scripts:

- `npm run lint`
- `npm run build`

There is no test script in the inspected `package.json`; do not claim a test suite passed unless one is added and run.

Also manually verify:
- Light and dark themes on the full page.
- Mobile menu open/close and keyboard behavior.
- Every in-page navigation anchor.
- Command copy and copied feedback.
- Hero preview choices and conditional output.
- Real video controls, chapter seeking and timestamp sync.
- npm version/download loading and unavailable fallback.
- No fabricated progress, dependency counts, install output or build results.
- No missing content from the existing landing page.
- No page-level horizontal overflow at 360px, 390px, 430px, 768px, 1024px, 1280px and 1440px.
- Reduced-motion mode and keyboard-only navigation.

---

## 11. Acceptance criteria

The redesign is ready when all of the following are true:

### Visual
- The first screen communicates what NextJS Master does and why conditional generation matters.
- The page has a recognizable Architectural Ink & Brass identity.
- No prohibited brand colours, generic neon, purple/blue gradients, unnecessary glass surfaces or filler artwork remain.
- Typography, radius, spacing, borders and surfaces are consistent.
- Light and dark themes are both complete.
- Desktop, tablet and mobile layouts are deliberately composed, not merely scaled.

### Product accuracy
- Supported CLI choices match the current generator source/package version.
- The Explore preview is clearly distinct from the actual CLI video.
- Conditional selections update the displayed dependencies/files/integrations correctly.
- The npm command is accurate and shared.
- The CLI video and timestamps are real.
- Validation stages are conditional where the CLI makes them conditional.
- No simulated state is presented as a real successful run.

### Functionality
- Navigation, menu, theme, copy actions, interactive previews, video chapters, npm data and external links work.
- Existing metadata, SEO, JSON-LD, canonical, Open Graph/Twitter, PWA and service-worker behavior remain intact.
- No existing useful landing content is silently removed.

### Engineering
- Code remains JavaScript-first and follows the current project structure.
- New dependencies are justified, not decorative.
- `npm run lint` and `npm run build` pass.
- No critical console errors, broken images/video, inaccessible controls or mobile overflow remain.

---

## 12. Reference files

### In this repository

- [Brand identity exploration](./brand-identity.md)
- `src/app/page.js`
- `src/app/globals.css`
- `src/app/layout.js`
- `src/data/media.js`
- `src/data/navigation.js`
- `src/sections/hero/`
- `src/sections/workflow/`
- `src/sections/conditional-generation/`
- `src/sections/capabilities/`
- `src/sections/project-examples/`
- `src/sections/proof/`
- `src/sections/validation/`
- `src/sections/reliability/`
- `src/sections/npm-activity/`

### Generator source (authoritative for CLI behavior)

- [Wizard questions](https://github.com/VishalChoudhary01/NextJS-Master-Setup/blob/main/src/wizard/index.js)
- [CLI lifecycle](https://github.com/VishalChoudhary01/NextJS-Master-Setup/blob/main/src/cli/main.js)
- [Dependency manifest](https://github.com/VishalChoudhary01/NextJS-Master-Setup/blob/main/src/packages/manifest.js)
- [Validation pipeline](https://github.com/VishalChoudhary01/NextJS-Master-Setup/blob/main/src/validation/pipeline.js)

This file should be updated whenever a deliberate design decision changes. During implementation, do not create a second undocumented set of colours, spacing rules, section order or CLI demo assumptions.


---

# Implementation-ready design addendum

**This addendum is authoritative.** It makes the composition and interaction decisions concrete enough to implement. Where an earlier high-level paragraph conflicts with this addendum, follow this addendum. This is a design-only change; it does not authorize changes to the generator package or landing-page application code.

**Source audit:** landing repository branch feature/abstract-brass-brand-identity; CLI generator source repository VishalChoudhary01/NextJS-Master-Setup, package source snapshot 0.4.2, audited 14 December 2026. Recheck the generator source and the published npm package before implementing or shipping the preview.

## 13. Final page order and overall composition

Follow the approved 13-section order in §18. In condensed form:

1. Header and navigation.
2. Hero: explanatory copy and one continuous CLI replay.
3. npm trust strip.
4. The work before the work.
5. Two approaches.
6. Behind the generator.
7. Real configurations.
8. What shapes the output (conditional generation + capability explanation).
9. UI primitives specimen.
10. Real CLI recording.
11. Validated output and reliability.
12. Final CTA.
13. Footer.

There is no standalone interactive wizard below the hero, no separate capability category navigator and no second npm activity section. The real CLI video is the only Watch proof. The terminal replay, video, static examples and source-backed diagrams each have distinct jobs.

### Page rhythm

- Use the shared 1280px content container and consistent horizontal page gutters.
- Keep the main section content aligned to the same left and right container edges.
- Alternate background values subtly: page background, secondary surface, page background. Do not give every section a different colour.
- Use the dark Carbon surface only for the real CLI/video proof where it improves contrast, the final CTA, and the footer that continues directly below it.
- A section may have a different background tone without needing a card around all of its content.
- The main desktop content width should remain readable; avoid full-width text paragraphs.
- Use one or two dominant visual moments (hero and terminal preview). All other sections should support the story rather than compete with them.

### Shared visual layers

Use the same layering contract anywhere a section includes decorative artwork:

| Layer | Role | Rule |
|---|---|---|
| L0 | Section surface | Theme token background; always present and never transparent. |
| L1 | Decorative art | SVG, transparent image artifact or WebGL canvas; pointer-events disabled and hidden from assistive technology. |
| L2 | Contrast mask | Optional theme-aware gradient/vignette that protects text and control contrast. |
| L3 | Content | Headings, paragraphs, terminal, video, stepper and interactive controls. |
| L4 | Local overlays | Menu, tooltip, selected-state indicator or other real interactive overlay. |
| L5 | Site navigation overlay | Mobile menu and other global overlays above page content. |

Never put an image artifact above text or controls. Artwork must not capture pointer or keyboard input. A decorative canvas must not become the click target for the hero CTAs.

## 14. Artifact and background-art direction

Use a small number of intentional artifacts, not an image in every section.

### Hero artifact

The hero does not use a background artifact. The headline, short explanation, workflow rail and terminal create the full composition. Do not add the framework SVG or a raster/WebGL layer behind the terminal; remove visual elements that are hidden by the terminal rather than preserving them as decorative scaffolding.

### Final CTA artwork

Use the existing project-owned vector `public/brand/artwork/hero-framework.svg` (viewBox 640 × 600) **only** in the final CTA. Although the filename contains “hero”, it is not a hero asset and must never be placed behind the hero terminal.

- Render the six-part framework as inline Motion SVG paths inside the CTA's L1 decorative background layer. Keep it right-aligned, vertically centered and no wider than 700px on desktop; use a smaller crop at mobile widths.
- Keep the brass treatment low-opacity and behind the right-side shell panel, with a restrained Tailwind radial falloff. The shell panel remains an opaque, high-contrast surface; no CSS mask selector or new bitmap is required.
- Keep all CTA text and the command at L3 above the artwork. The artwork is pointer-inert and aria-hidden.
- Apply the final CTA's own decorative framework parallax here: as the CTA crosses the viewport, map section scroll progress from 0 → 1 to Y = +14px → 0 → -14px with Motion spring smoothing. No scale, rotation, cursor response or looping motion. Reduced motion fixes Y at 0.

### Asset ownership and section placement

| Section | Exact asset / status | Placement and purpose | Scroll treatment |
|---|---|---|---|
| Hero | None | Typography and opaque DOM terminal only. | No image/parallax. |
| npm trust | None | Actual npm mark and live package data. | No parallax. |
| The work before the work | Planned Pexels source: `work-before-work.webp` (pending download). | Masked atmospheric blueprint photo behind the right half of the manual-setup sequence; replaces the rough SVG stack. | Scroll drift ±18px; manual trace remains independently scroll-linked. |
| Two approaches | Planned Pexels sources: `two-approaches-manual.webp` and `two-approaches-structured.webp` (pending download). | Distinct masked image fields behind conventional setup and choose-first generation. | Short one-time reveal; no looping motion. |
| Behind the generator | `public/brand/artwork/workflow-layers.svg`. | Project-owned architectural pattern behind the three-phase explanatory rail. | Scroll drift ±24px; one-time progress sequence. |
| Real configurations | None | Actual DOM/file-tree output examples. | One-time reveal; no selector form. |
| What shapes the output | Planned Pexels source: `output-modular-model.webp` (pending download). | Masked image behind the static dependency-to-file explanation. | Scroll drift ±16px; connectors reveal once. |
| UI primitives | None | Actual DOM specimen components. | One-time reveal only. |
| CLI proof | Existing MP4 and its poster. | The recording is the proof visual, not a decorative background. | Native controls, no autoplay/parallax. |
| Validated output and reliability | Planned `public/brand/artwork/validation-paper-grain.svg` (not created yet), plus a Tailwind radial light utility. | Full-bleed, low-contrast irregular paper speckles and one diffuse brass-toned light falloff behind an opaque source-backed workspace. No photo, grid, contour, diagonal/vertical/horizontal linework or diagram artwork. | Background remains static. The factual workspace reveals once; no fake completion. |
| Final CTA | `public/brand/artwork/hero-framework.svg`. | Inline Motion SVG assembly based on the six framework faces, right-side and behind the shell panel; warm radial falloff in Tailwind. | One-time piece drawing and settling, paired circular traces, spring-smoothed ±14px vertical parallax, no looping motion. |
| Footer | Separate wide architectural cutaway in its own layout zone; explicitly not a logo or brand mark. | One-time Motion path drawing within the footer reveal, then still. No parallax. |

Use imagery only when it explains or strengthens a specific part of the product story. Prefer a section-specific, self-hosted image or a project-owned vector pattern over generic developer/laptop stock photography. Keep source page, creator, license, retrieval date and any required attribution in `docs/design/asset-manifest.md` before shipping a third-party image. Never hotlink a stock image in production.

Do not reintroduce the generic hero dot grid or full-section line/grid fields. The only approved fine-grain exception is the non-directional paper-speckle texture documented for Validated output and reliability; it contains no lines, grid or diagram marks. Prefer whitespace and actual product evidence over decorative wallpaper.

## 15. Hero composition, layers and interaction

### Layout

**Desktop, 1280px and wider**
- Use an asymmetric 12-column composition: approximately 5 columns for copy and 7 for the visual.
- The copy column contains, in order: eyebrow, headline, supporting paragraph, action row, command block and compact trust metadata where it fits.
- The visual column contains the terminal preview only. Give it enough width for the transcript to read comfortably; do not layer a second scene behind it.
- Keep the terminal large enough for several prompt lines to be readable. Do not squeeze it into a narrow floating card.
- The hero should feel composed rather than like two unrelated columns. Align the terminal's vertical center with the main headline/action region.

**Tablet**
- Keep the two-column composition only while each column remains readable. At narrower tablet widths, place copy first and the terminal below it.

**Mobile**
- Stack eyebrow, headline, description, actions, command and terminal in that order.
- Keep mobile free of decorative hero artwork; preserve the copy-first, full-width-terminal layout.
- Allow action buttons and metadata to wrap naturally. Do not stretch small labels to full width.

### Hero layers

1. Paper/Carbon theme surface.
2. Copy and action content with a one-time staggered reveal.
3. Terminal window with a separate, restrained entrance and its own opaque surface.

The terminal window gets the strongest surface contrast and the most legible border. Use the approved 6px panel radius and keep its near-black surface opaque.

### Hero entry motion

Use Motion for DOM content:
- Eyebrow: opacity in, no large movement.
- Headline: reveal as one coherent text block, not letter-by-letter.
- Paragraph: short fade/translate after the headline.
- CTA row and command: follow with a small stagger.
- Terminal: fade and move upward by a small distance as a separate entrance beat. Once settled, its own self-running CLI playback begins when the terminal viewport first enters view.
- Use one viewport-triggered entrance and one playback start. Do not replay the entrance or restart the sequence every time a visitor scrolls away and back.
- The command uses a smooth baseline-preserving clip reveal; option selection is a separate moving cursor; output is revealed in short groups. Page scroll never drives this internal sequence.
- Keep the total hero entrance restrained; avoid a long cinematic wait before the visitor can use the command or CTA.

The hero terminal shows a complete but curated illustrative pass through the real wizard prompts and output. It is not an interactive configuration form or a live shell. The separate CLI recording remains the evidence of actual execution.

### Hero interactions

- Primary CTA scrolls to the hero terminal.
- Secondary CTA scrolls to the real CLI video section.
- The terminal is a visual replay: the selector moves through source-backed options and confirms the audited sample values, but visitors do not edit the configuration inside the hero.
- Visitors configure and generate a project by running the CLI locally; no interaction should imply that a real project has been created in the browser.

## 16. Motion, Three.js and WebGL responsibilities

Use each technology for the work it is good at. Do not use WebGL to render terminal text, controls or progress labels.

### Motion / motion/react — primary interaction system

The repository already uses motion and imports from motion/react. Use it for:
- Hero copy and terminal entrance.
- Wizard prompt and answer transitions.
- Conditional dependency/file-tree changes.
- Workflow connector fills and number-to-check transitions.
- Section reveal and small hover/pressed feedback.
- Theme icon transition.
- Menu open/close and small local UI state changes.

Use a shared motion vocabulary:

| Interaction | Target duration | Movement |
|---|---:|---|
| Icon/control feedback | 140–180ms | Opacity, colour or 1–2px movement. |
| Choice selected | 160–220ms | Border/fill and check indicator. |
| Wizard prompt transition | 220–300ms | Opacity plus 4–8px vertical movement. |
| Output/file-tree update | 220–320ms | AnimatePresence/layout change; no dramatic reflow. |
| Section reveal | 320–480ms | Opacity plus up to 10–14px. |
| Hero entrance | 650–850ms | Staggered opacity + 10–14px movement for copy; terminal enters separately. |

Use a shared easing curve close to cubic-bezier(0.22, 1, 0.36, 1). Keep stagger intervals around 40–70ms. Avoid spring overshoot for technical UI. All motion must respect prefers-reduced-motion.

### Three.js / WebGL — not part of the hero

Three.js/WebGL is not used in the current hero. The terminal and its content stay in semantic DOM, while Motion handles the copy entrance, terminal entrance and transcript presentation. Do not add a canvas behind the terminal or make hero content depend on a WebGL fallback. Any future 3D work requires a distinct, visible product benefit and a separate design review.

### Where WebGL must not be used

Do not use Three.js for:
- Terminal prompt text or typing.
- Wizard options, step labels or checkbox state.
- Progress lines or check marks.
- Capability descriptions and file trees.
- Video playback.
- Footer or navigation.
Those remain semantic HTML and SVG/CSS, animated by Motion where useful.

## 17. CLI flow reference and hero replay contract

This section records the authoritative generator prompt order and branch rules so the hero's illustrative transcript and every static output example remain accurate. **It does not authorize a separate browser wizard or interactive configuration form below the hero.** Real configuration is performed by running the CLI locally.

### Three visitor modes must remain distinct

**Replay / Hero**
- One DOM terminal transcript in the hero, driven by a versioned snapshot of the CLI prompts and output.
- The transcript is illustrative. It does not execute npm or write files on the visitor's computer.
- The lower page must not repeat prompt groups as editable fields, option cards or another terminal.

**Watch / Recorded CLI**
- The existing MP4 is the real terminal recording.
- Chapter navigation seeks the real video.
- Do not overlay fabricated transcript output as if it were synchronized terminal execution.

**Create / Run locally**
- Copy the canonical npm command and run it in the visitor's own terminal.
- The website cannot start an arbitrary installation on the visitor's device.

### Verified wizard order and branch rules

The generator source inspected for this document currently uses this exact high-level order:

| Order | Prompt group | Choices / behavior |
|---:|---|---|
| 1 | Project name | Text prompt only when a project name was not supplied as a command argument. |
| 2 | Project type | Landing Page, Website, Dashboard. |
| 3 | Language | TypeScript or JavaScript; skipped/forced by --ts or --js; non-interactive --yes uses TypeScript. |
| 4 | Package manager | npm, pnpm, Yarn, Bun. |
| 5 | Styling | Tailwind CSS v4 or Global CSS. |
| 6 | Code quality | ESLint, Biome or None. |
| 7 | React Compiler | Yes/No; default Yes. |
| 8 | Motion | Yes/No; default Yes except Dashboard defaults to No. |
| 9 | Lenis smooth scrolling | Yes/No; default Yes except Dashboard defaults to No. |
| 10 | Theme | Yes/No; default Yes. |
| 11 | Redux Toolkit | Yes/No; default No. |
| 12 | Zustand | Yes/No; default No. |
| 13 | TanStack React Query | Yes/No; default No. |
| 14 | React Hook Form | Yes/No; default No. |
| 15 | Zod | Yes/No; default No. |
| 16 | React Icons | Yes/No; default Yes. |
| 17 | Lucide Icons | Yes/No; default No. |
| 18 | shadcn/ui | Asked only when Tailwind CSS v4 is selected; default No. |
| 19 | shadcn components | Asked only when shadcn is selected; Button, Card, Input, Label, Separator, Skeleton; initial selection is Button and Card. |
| 20 | clsx | Asked only for Tailwind when shadcn is not selected; default No. |
| 21 | tailwind-merge | Asked only for Tailwind when shadcn is not selected; default Yes. |
| 22 | Navbar | Yes/No; default Yes. |
| 23 | Project structure | Landing sections, Website pages or Dashboard features, based on the chosen project type. |

Project-structure options and current defaults:
- Landing Page: Hero, Features, Testimonials, Pricing, FAQ, CTA. Initial selection: Hero, Features, CTA.
- Website: About, Contact, Projects, Blog. Initial selection: About, Contact.
- Dashboard: Overview, Users, Settings, Products, Orders. Initial selection: Overview, Users, Settings.

The wizard also supports non-interactive `--yes` and language flags `--js` / `--ts`. These are generator facts, not permanent design copy. Reconfirm the generator source/version before updating the snapshot.

### Snapshot data contract

Keep a versioned reference snapshot for the hero transcript and static examples:
- Wizard schema: real prompt order, option IDs, labels, defaults and conditional visibility.
- Capability manifest: selected choice → dependencies, files and integrations.
- Template manifest: project type → available sections, pages or features.
- Demo metadata: package version, generator source commit and refresh date.

The generator repository remains authoritative. Update the snapshot when the CLI changes; do not improvise prompts or maintain an independent source of truth.

### Hero transcript behavior contract

Provide the command/output transcript, an accessible static transcript for reduced-motion users, a bounded internal viewport and manual-scroll-safe auto-follow. Typed command/answer text is revealed with a Motion value and clip path rather than per-character React updates. Keep the same keyed transcript row mounted through typing and confirmation so the next line is appended below without a remount jump. Single-choice and Yes/No questions use a separate moving selector; Landing sections use the real multi-select defaults. One retargetable Motion spring follows the new transcript height at prompt/output checkpoints; manual scroll suspends it until the visitor returns near the bottom. Page scroll never controls playback. Do not render previous/next prompt buttons, answer inputs or editable selection controls on the landing page. Replay is illustrative; visitors can scroll the transcript without changing generator choices.

Never invent package-registry responses, dependency counts, generated files, build success or validation success. Label illustrative output honestly and do not style it as an actual completed CLI run.

## 18. Complete landing-page section map: composition, imagery, motion and responsive behavior

This is the implementation map for the entire page. It supersedes older one-section-at-a-time layout notes where they conflict. The page should feel designed as one editorial experience with distinct compositions—not a stack of cards, forms, selectors or repeated split panels.

| Order / section | Purpose and layout / alignment | Image, pattern and visual layers | Motion and icon behavior | Responsive behavior |
|---|---|---|---|---|
| 01. Header and navigation | A compact sticky header. Brand left; primary section anchors centered; theme control and one CTA right. Avoid overfilling the header with secondary resource links. | Theme-token surface, fine bottom rule after scroll. No image, pattern or parallax. | Small border/surface change on scroll. Menu opens/closes with short opacity and vertical movement. Theme glyph remains visually stable during first paint. | Desktop: one row. Tablet: collapse lower-priority links before crowding. Mobile: brand, theme toggle and menu trigger; accessible overlay with clear close action and focus management. |
| 02. Hero | Main product introduction. Desktop uses an asymmetric two-column composition: readable copy on the left; large DOM terminal on the right, aligned to the composition edge. Do not force it into a narrow card. | No image/art behind the hero terminal. The terminal is the product visual: opaque Carbon/Ink, selectable DOM text, real-looking prompt/output hierarchy. | One-time stagger for copy/actions; separate short terminal entrance; command typing/output replay inside a fixed-height internal viewport. No terminal resizing, image parallax or background loop. Reduced motion shows a full static transcript. | Tablet: copy above or beside terminal only while both remain legible. Mobile: copy/actions first, full-width terminal beneath; no page-level horizontal overflow. |
| 03. npm trust strip | One short credibility row, not a statistic-card section. npm mark, package name/version, last-seven-days downloads and package link. | Quiet surface tint and thin rules. No image or pattern. | Data comes from the existing server-fetched stats. One subtle reveal; no number counter gimmick or duplicate fetch. | Desktop: one line. Tablet/mobile: natural wrap into two compact rows; never truncate the package name or timeframe. |
| 04. The work before the work | Heading and a single four-stage manual-setup process. Desktop: heading/copy aligned left; horizontal stage sequence below with even reading rhythm. Avoid four separate card shells. | Replace the rough `setup-paper-layers.svg` artwork. Use a self-hosted, locally optimized photo from Pexels: [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/). Planned local file: `public/images/sections/work-before-work.webp`. Use as a right-side, masked image layer with a warm paper/brass overlay; the content and progress line remain above it. | One-time content reveal. The connector fills with scroll position. The active stage icon animates when the reading trace reaches it and also on hover/focus; the square outline draws once and stays. No completion checkmarks. Background drift is restrained (±18px). | Desktop: photo occupies the right 40–50%, with a gradient mask protecting text; steps run horizontally. Tablet: reduce image area and use a two-by-two sequence if a four-wide row becomes cramped. Mobile: vertical sequence; photo becomes a cropped upper/right atmosphere at low opacity; active step stays readable. |
| 05. Two approaches | A strong editorial comparison between conventional manual setup and choose-first generation. Make the difference understandable at a glance, then use concise matched evidence rows. Do not repeat the four cleanup steps as a second list. Avoid equal rounded cards. | Two photographic background layers: manual side uses [Printed Designs and Drawings over the Work Table — Tima Miroshnichenko](https://www.pexels.com/photo/printed-designs-and-drawings-over-the-work-table-6614747/) at `public/images/sections/two-approaches-manual.webp`; choose-first side uses [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/) at `public/images/sections/two-approaches-structured.webp`. Images are edge-to-edge masked backdrops behind each half, with a theme-aware contrast gradient; do not become full-bleed text wallpaper. | Header and two sides reveal with a restrained stagger; each side may drift 8–12px as it enters view, but no looping parallax or moving connector. No progress icons/checkmarks. | Desktop: two broad adjacent visual fields separated by a single rule; text aligned toward the upper-left of each half. Tablet: stack if copy becomes narrow, maintaining image crops. Mobile: stack the two approaches as two compact editorial panels with the image as a shallow top/backdrop crop, not tall photo cards. |
| 06. Behind the generator | Explain Define the project → Generate in staging → Validate and promote. Use one connected rail with open editorial columns, not three standalone cards. | Keep the project-owned `workflow-layers.svg` as the single vector pattern, masked to the right/background. Do not use another stock photograph here. | One-time sequence. Connector fills phase by phase. Active square's brass outline draws around its perimeter once—not a spinning 360° ring. Completed number becomes a check. Active icon plays automatically and also on hover/focus. Keep the active animation while the phase is active; stop only when inactive and not hovered/focused. Pattern parallax ±24px. | Desktop: horizontal three-column rail with connector centered on marker. Tablet: preserve three columns only when marker/labels fit; otherwise transition to vertical rail. Mobile: vertical rail, full-width text and connector positioned consistently beside markers. |
| 07. Real configurations | Show real Landing Page, Website and Dashboard structures as evidence of the generator's range. Prefer one large primary example with two compact supporting examples rather than three matching cards. | No stock image. Use the real semantic file-tree/output preview and example data, not screenshots of generic dashboards. | A calm one-time reveal. No selector form, no tabbed option cards and no progress animation. If one example is expanded, keep the layout stable and reveal its details within a reserved region. | Desktop: asymmetric editorial layout; one primary file-tree preview on the left/center, two supporting configuration summaries in a vertical rail. Tablet: primary example then two side-by-side summaries. Mobile: primary example followed by two compact stacked examples; file paths wrap safely. |
| 08. What shapes the output | Combine Conditional Generation and Capabilities into one explanatory section. Explain the route from project type/language/styling/capability choices to packages, providers, configuration and generated files. Use one large cause/effect map and static conditional examples (for example Motion selected/not selected) grounded in the CLI snapshot. No editable fields or duplicated option groups. | Use [Close Up Shot of a Miniature Building — Steph](https://www.pexels.com/photo/close-up-shot-of-a-miniature-building-13727724/) as a locally hosted right-side image layer at `public/images/sections/output-modular-model.webp`. Overlay or pair it with an original, restrained dependency-to-file mapping diagram. Use a gradient/mask to protect labels and code. | Static diagram with staged line/connector reveal. Individual dependency/file nodes can reveal once, but do not animate fake installation, green checks or execution progress. Photo drifts ±16px with scroll. No repeated active stepper. | Desktop: text/cause column left, architectural output map and image layer right. Tablet: map follows copy and image shifts behind the map's outer edge. Mobile: crop image as a top or side atmosphere; present input → resolver → output as a clean vertical sequence, not a tiny horizontal graph. |
| 09. UI primitives | A full-width textured section with a compact eligibility strip and one asymmetrical six-tile bento. Showcase Button, Card, Input, Label, Separator and Skeleton as component specimens; keep source/dependency facts in a compact footer rather than a left configuration rail. | A product-owned architectural-paper texture spans the entire viewport width behind the centered content container. Use a local SVG/CSS artwork layer with broad abstract shadow planes, fine paper grain and sparse registration geometry. Keep every specimen on a solid theme-aware raised surface; no texture directly beneath component previews or source text. No stock photo. | Reveal the bento as one composition with a 55–70ms tile stagger. Give each specimen a distinct purposeful micro-animation: Button press/settle, Card content-layer assembly, Input focus-border preview, Label/control pairing reveal, Separator center-outward draw, Skeleton shimmer (two sweeps only while visible). No fake save action, tab inspector, sticky panel, parallax or infinite card loops. | Desktop: four-column bento with Card spanning 2×2, Button and Input in the top-right cells, Separator spanning the next two cells, then Label + wide Skeleton. Tablet: two columns with the Card and Skeleton spanning the width. Mobile: one column in semantic reading order; allow each preview to grow naturally and keep every control/path readable. |
| 10. Real CLI recording | The real Watch experience: one 16:9 video, native controls and source-backed chapter navigation. | The existing MP4 and poster are the only media. Diffuse Antique Brass and warm-graphite radial light plus a soft Carbon vignette sit behind the video column; no image asset, mock terminal overlay, frame or parallax. | No autoplay. Poster-first, `preload="none"`; chapter seeks and active chapter follow real video time. The background fades in once and remains static. | Desktop: large player with chapter rail beside it. Tablet/mobile: player first, compact chapter navigation below. Maintain full 16:9 content and generous tap targets. |
| 11. Validated output and reliability | Four grouped execution moments; a distinct conditional-gates explanation; three precise recovery scenarios; and one final promotion rule. Preserve preflight/destination protection, staging, generation/resolution, install/dependency verification, integrity checks, production build and conditional TypeScript/ESLint/Biome behavior. | Full-bleed, product-owned, seamless micro-speckle paper-grain SVG plus one very soft, off-centre brass-tinted radial light falloff. No photo, topographic art, diagram, diagonal/vertical/horizontal lines, geometric planes or grid. The workspace remains opaque. Use Tailwind CSS v4 utilities in JSX; no section-specific `globals.css` selectors. | Reveal the workspace once with short staggered rows. Texture and light remain static; icons and process states remain static; no progress connector, fake success, percentage, spinner, shimmer or live-run indication. Recovery is factual editorial content. | Desktop: four execution columns across the workspace; conditional gates and recovery split into two columns beneath. Tablet: 2×2 execution layout; gates/recovery stack if narrow. Mobile: one ordered process list, then gates, recovery and promotion rule; texture remains low-contrast and no hover-only detail or nested scrolling. |
| 12. Final CTA | Closing action with editorial message, canonical install command, real clipboard interaction, npm link and grounded stats. The command is presented in one convincing shell panel, without fabricated execution output. | Reuse `hero-framework.svg` geometry as six inline Motion SVG faces with circular traces, behind the right-side shell panel. No new image download. | One-time framework assembly, falling/settling glyph reveal, spring-smoothed ±14px background parallax and a success-only clipboard transfer timeline. Reduced motion shows the complete command and static artwork. | Desktop: message/stats left and dominant command panel right. Tablet/mobile: message first, shell panel beneath; command alone can scroll horizontally and the page never overflows. |
| 13. Footer | Continue the CTA's Carbon/Ink surface. Keep the existing shared logo component in the brand column, the Product/Resources/Community navigation and the final license/copyright/back-to-top row. | One wide, footer-only architectural structure study in a dedicated open area. It is asymmetric, landscape-oriented and purely decorative; it must not resemble or replace the logo. No photo, repeated CTA framework, grid wallpaper or background artwork behind link text. | One coordinated viewport-triggered close: architecture linework draws, brand and navigation groups settle in a stagger, a fine divider extends, and metadata arrives last. Motion stops after the entrance; no parallax or looping. | Desktop: brand, three link groups and artwork in three aligned zones. Tablet: brand + artwork on the first row, navigation beneath. Mobile: brand, shallow full-width artwork, two-column links and a wrapping metadata row. |

### 18.1 Asset download and licensing gate

The Pexels source pages above were checked during this planning pass. They identify the selected photos as free downloads. Pexels states that its photos may be used for free online, can be modified and do not require attribution, though credit is appreciated: https://www.pexels.com/license/.

**The photos are selected but not yet downloaded into the repository.** During the asset implementation pass:
- Download the original image files from the photo pages, not from a third-party image mirror.
- Keep the photo page, creator, retrieval date and license note in `docs/design/asset-manifest.md`.
- Optimize crops to WebP/AVIF and store local copies in `public/images/sections/`; never hotlink them in the deployed page.
- Check the crop at desktop, tablet and mobile widths and add a restrained theme-aware overlay so text remains legible.
- Retire `setup-paper-layers.svg` and `setup-planes.svg` from the Problem section once the photo treatment is implemented. Keep `workflow-layers.svg` and `hero-framework.svg` in their specified roles.
- If any candidate does not crop cleanly or has a licensing concern, replace it with another verified free source before implementation; do not substitute a random stock image.

### 18.2 Page-wide composition rules

- Treat the landing page as one visual narrative. Vary section alignment, image placement, visual density and rhythm; do not repeat the same section-header split, card grid, tabs or bordered panel.
- Use images only in the three explicitly mapped photo sections (four photos total). Hero, npm strip, workflow, real configurations, UI primitives, CLI proof, validation/reliability and footer rely on typography, real product output, diagrams or the video rather than extra stock imagery.
- Use one image layer per mapped photo composition. Do not add decorative artwork behind the hero terminal.
- Keep all decorative images pointer-inert, aria-hidden and masked/overlaid. They must sit below section content in a dedicated layer.
- Use Motion for one-time section reveals, the two meaningful progress stories, the four planned image parallax layers and small control feedback. Do not animate every section continuously.
- Use the same reduced-motion policy everywhere: no automatic progress/icon loops, no parallax and no long entrance motion; all text and structure remain immediately available.
- Preserve the Ink & Brass identity, 4px default radius, restrained 2–6px corners, natural wrapping and deliberate whitespace. No neon, violet/purple/pink accents, excessive pills or glass cards.
- Each section must have a clear purpose and an alignment rule. Use full-bleed imagery only where the section map explicitly calls for it.
- Do not place two adjacent sections with the same background, layout and motion recipe unless their narrative relationship requires a continuous block (CTA and footer are the intentional exception).

### CLI recording behavior contract

- Mount exactly one `CliVideo` instance at every viewport size. Do not render separate desktop, tablet and mobile players behind CSS visibility classes; hidden duplicate video elements can load or play when a chapter is selected.
- Keep the player at a true 16:9 ratio. Use `object-contain` so terminal content is never cropped, a dark opaque media surface, and the existing poster and MP4 declared in `src/data/media.js`.
- Use `preload="none"` and do not autoplay. Native browser controls remain the only playback controls.
- Each chapter label displays its timestamp formatted as `mm:ss`. Timestamps remain sourced from `cliChapters`; do not estimate or replace them.
- A chapter selection immediately marks that chapter active, seeks to its real timestamp and requests playback. If playback is rejected by the browser, keep the selected timestamp and allow the visitor to use native controls.
- Manual seeking and normal playback update the active chapter from the video `currentTime`. Only update the active chapter when the chapter boundary changes.
- Chapter navigation is navigation, not task progress. Do not mark earlier chapters as complete, add check marks, fill a connector, or imply that the viewer has completed an operation.
- At desktop, place the chapters in a compact vertical rail beside the dominant video. At tablet/mobile, place the same chapter navigation below the player in a responsive grid; avoid page-level horizontal scrolling.
- Keep the chapter rail keyboard accessible with visible focus, descriptive seek labels and a programmatically exposed current chapter. Under reduced motion, show the final layout without entrance movement.

### Final CTA and footer contract

#### Final CTA — Start building: kinetic install scene

- Keep the CTA and footer on one continuous Carbon/Ink surface. The footer begins immediately below the CTA with one fine separator.
- Use an editorial two-column composition at desktop: message and npm context on the left; one dominant shell-command panel on the right. On tablet/mobile, stack the message first and the shell panel second. Do not turn the final CTA into a repeated card grid.
- Preserve the established message: “Start with the project you actually need.” Keep the supporting explanation concise and focused on choosing a stack, generating a foundation and then building the product.
- Preserve the canonical command exactly as `npx nextjs-master-setup@latest`. Keep it visible, selectable and independently copyable. The command is a shell command preview; it does not execute in the browser and must not show fake installation output or success.
- Render a real terminal-style panel rather than an editor mockup: restrained window chrome, a clear `bash` label, prompt gutter, monospace command, command-ready caret and a dedicated copy control. Avoid invented tabs, file names, logs, package installation status or fabricated execution results.
- Keep the npm action pointed at `https://www.npmjs.com/package/nextjs-master-setup`. Display only the version and last-seven-days download value passed from the existing server-side npm data layer; omit either value when unavailable.
- Present that information as one compact clickable package lockup using the official `SiNpm` brand mark from the already-installed `react-icons/si` package in npm red (`#CB3837`), followed by `nextjs-master-setup`, the optional version and the optional last-seven-days download count. The entire lockup opens the real npm package page. Do not draw a substitute npm logo, add a new asset/dependency, fetch stats again or create a second statistics card.
- Preserve the existing one-line npm destination and the exact npm statistics data source. Do not introduce guessed docs, community, GitHub or support links.

#### Footer — architectural close

- Keep the existing `Logo` component untouched in this footer implementation. A future logo redesign must be supplied as a separate brand decision; this artwork is not a logo proposal.
- Create a wide, asymmetric architectural structure study as inline SVG in `src/sections/footer/footer-architecture-art.js`. Build it from offset platform planes, open structural edges, a few vertical supports, fine construction traces and small anchor nodes. It should read as a cropped architectural cutaway / physical study, not as a centered symbol.
- Do not use a closed hexagon, symmetrical badge, monogram, letterform, central medallion, icon lockup or any geometry intended to become a standalone brand mark. Do not reuse the Final CTA's six-face framework.
- Keep the artwork in its own layout column: 3 zones on desktop (brand / navigation / artwork), brand + artwork on the first tablet row with navigation beneath, and a shallow full-width decorative scene between brand and navigation on mobile.
- Keep the existing footer URLs and labels from `footer-data.js`. Do not invent documentation, community, social or support destinations.
- Animate the linework once with Motion path-length drawing. Low-opacity structural planes settle underneath; no continuous motion, parallax, pointer tracking, scroll-scrub, glow pulse or particle loop.
- Coordinate one parent viewport reveal: brand first, navigation headings and links in nested short staggers, architectural linework as the visual beat, divider draw, then footer metadata. No child should independently replay when it enters view.
- Use Tailwind CSS v4 utilities for all static layout and styling and Motion for the reveal. No footer selectors in `globals.css`, CSS Modules, custom keyframes or new dependencies.
- Under reduced motion, show the complete artwork and all footer content immediately. Preserve the focus state and the existing back-to-top behavior.

#### CTA background and framework pattern

- Keep the base section on the continuous Carbon/Ink surface, with a restrained warm brass light falloff and soft edge vignette. Protect heading and command contrast.
- Derive the expressive background motif from the existing six-piece geometry in `public/brand/artwork/hero-framework.svg`. Render the animated paths inline in a small CTA artwork component so Motion can animate their individual paths; do not rasterize the motif or add a stock image.
- On first entry, reveal the six separated framework segments in a short, controlled assembly: each segment traces or moves a few pixels into alignment, then a pair of thin circular paths resolves around the central aperture. This is an abstract brand pattern, not a product-progress indicator.
- The assembly runs once and settles into a low-opacity static composition. No endless rotation, orbiting particles, pulsing rings, cursor-following, grid, diagonal linework or looping shimmer.
- The assembled motif stays behind the right-side shell panel and in the surrounding negative space. It must never overlap readable command text or reduce contrast.
- Use Motion SVG path drawing and transform animation, with scroll-linked movement limited to a subtle vertical parallax on the background layer only. Do not animate the message, shell panel or command position in response to scrolling.
- Do not use Three.js/WebGL for this CTA. The visual is a two-dimensional vector construction; inline SVG plus Motion provides path drawing and sequenced transforms without adding a WebGL canvas, a Three.js dependency, GPU resource management or another rendering lifecycle.

### Implementation ownership — Tailwind CSS v4 + Motion only

- Use Tailwind CSS v4 utilities directly in JSX for every static visual property: layout, spacing, typography, responsive behavior, borders, surfaces, gradients, masks and shadows.
- Use Motion for every animated property and sequence: section reveal, framework SVG path drawing and assembly, command glyph settling, caret movement, scroll parallax, clipboard transfer, clipboard icon drawing and feedback-state transitions.
- Do not add CTA-specific rules to `globals.css`, CSS Modules, styled-components, `<style>` blocks, section-scoped CSS variables, custom keyframes, CSS animation declarations, CSS transition declarations or a new stylesheet.
- Static gradients/backgrounds are allowed only as Tailwind arbitrary-value utilities in JSX. Dynamic SVG/transform/opacity values must be animated with Motion components and controls. A Motion `style` prop is reserved for Motion values; normal presentation stays in Tailwind classes.
- Implemented: the legacy `.cta-art-layer` and `.cta-art-layer-mobile` selectors have been removed from `globals.css`; no replacement CTA CSS selectors were added.

#### Command reveal choreography

- Trigger the command reveal once when the shell panel enters the viewport. First settle the terminal chrome and prompt gutter; then assemble the exact command from semantic tokens.
- Do not use the familiar horizontal character-by-character typewriter effect. Reveal the command by semantic whitespace-separated tokens; within each token, glyphs enter from slightly above their final baseline, sharpen from a small blur and settle with a restrained spring. Add a short inter-token pause so `npx` and the package identifier read as distinct command parts.
- Keep the command on one stable line with an internal horizontal overflow treatment on narrow screens. The page itself must never overflow horizontally.
- A slim caret follows the insertion point during the reveal, then settles at the end of the command and stops blinking after a brief finish cue. Do not add fake terminal output or imply the command has run.
- Keep a single, complete accessible command string in the reading/accessibility tree. The animated glyph layer is decorative and hidden from assistive technology; do not expose every character as separate announcements.
- Add a small, keyboard-accessible replay control in the terminal chrome. It replays only the command reveal, not an install process. The first automatic reveal runs once; it does not loop.

#### Copy-to-clipboard motion choreography

- The copy button performs the actual `navigator.clipboard.writeText(installCommand)` operation. Do not start a success animation or announce success before the clipboard promise resolves.
- On success, coordinate one short visual transfer:
  1. The copy control compresses slightly and the command row receives a warm selection sweep.
  2. A translucent visual duplicate of the command lifts from its baseline, compresses into a slim payload strip and travels along a curved path toward the copy control.
  3. Only after the payload reaches the measured copy-button position, the clipboard outline and top clip draw into place; the confirmation check draws last.
  4. The button icon and live status resolve to “Copied”. Hold briefly, then return to the idle copy control.
- Keep the original command visible and selectable throughout. The transfer duplicate is visual only and must not replace or mutate the canonical command text.
- Use a scoped Motion timeline for the coordinated selection, transfer and icon sequence. Stop/clean up the timeline on unmount and prevent rapid repeated clicks from starting overlapping sequences.
- On clipboard failure or unavailable browser permissions, do not play the success sequence. Show a clear failure message and retain manual command selection as the fallback.
- Expose copy success/failure through one polite live region. The icon animation is decorative; the button has a descriptive accessible name and visible keyboard focus.
- Under reduced motion, show the complete command immediately, skip the framework assembly and transfer choreography, and use a simple immediate copied/failed label state after the real clipboard result.

#### CTA responsive and theme behavior

- Keep the dark terminal surface near-black in both page themes. The CTA/footer remains a fixed Carbon/Ink brand surface and must not flash during theme changes.
- On desktop, give the shell panel enough width for the full command and the transfer path. On tablet, stack the panel beneath the message when the two-column layout becomes cramped.
- On mobile, keep the copy control pinned to the right of the command row, make only the command viewport horizontally scrollable, and shorten the visual transfer path to remain inside the panel. No page-level horizontal overflow.
- At short viewport heights, do not use sticky positioning for the CTA. Avoid parallax or scroll-linked effects that compete with reading or copying.
- Keep the footer unchanged: existing `footer-data.js` destinations only; external links open safely in a new tab; in-page links point to real section IDs. Desktop uses the brand column plus three link groups; tablet uses two link columns; mobile keeps the brand first and the link groups wrap into two columns.
- Keep copyright, MIT license and compact back-to-top control in the bottom row. The back-to-top action respects reduced motion.

**Pass conditions:** the background motif assembles once and remains quiet; the full command is readable at every width; the glyph reveal is not a conventional typewriter; copy animation visually transfers the command into the clipboard; success is shown only after the real clipboard operation succeeds; failure remains recoverable; reduced-motion and keyboard paths remain complete.

**Implementation status, 16 December 2026:** the final CTA now uses a staged two-line headline reveal, the official `SiNpm` mark and a single npm package lockup, staggered framework SVG assembly with anchor points and circular traces, token-grouped command glyph reveal, and a three-stage clipboard animation whose success follows the real clipboard result. Section styling is in Tailwind CSS v4 JSX utilities; CTA-specific CSS was removed from `globals.css`. The npm lockup reuses the existing server-provided stats props and package link. Source changes are committed; build verification remains separate.

### Validation and reliability behavior contract

- The execution diagram is explanatory documentation of the audited CLI, never a live progress display. Do not animate nodes into success, show check marks, percentages, or a fabricated "ready" result.
- Show the execution sequence in source order: temporary staging, selected package install and package-presence verification, generated-project integrity, Next.js production build, conditional quality gates, then promotion.
- Integrity claims must stay within `validateGeneratedFiles`: import package declarations, resolvable local `@/` aliases, JavaScript extension/type-annotation rules, route default component function, required files for selected options, selected disabled-path absence, Tailwind/Global CSS consistency, shadcn configuration and React Compiler configuration.
- Do not claim a full test suite or general runtime integration test. The generator runs a production build; only the TypeScript and code-quality gates are conditional as described.
- TypeScript runs `tsc --noEmit` only for TypeScript projects. ESLint runs only when selected. Biome performs its fix pass and then the generated lint script. None means no ESLint or Biome command.
- Promotion is a separate final operation after all applicable checks succeed. Do not style it as a validation check or as already completed.
- Explain failure cleanup accurately: pre-validation failure and cancellation trigger best-effort staging cleanup; cancellation also attempts to stop the active process; final-move failure after validation preserves the valid project and prints a manual move command.
- Use open editorial rows and thin rules instead of a generic card grid. Keep all reliability statements static; they describe program behavior, not the visitor's current run.

### Capabilities — output mapping contract

Keep this section explanatory, not a second configuration surface. The category navigator is a way to inspect the consequences of supported choices; the interactive CLI wizard owns all editable configuration.

- Show the project foundation choices, state/data packages, experience foundations, form tooling and UI utilities.
- For every row, distinguish package additions from generated files, providers or configuration changes. Do not use a green checkmark or wording that implies every option is enabled simultaneously.
- Keep mutually exclusive choices explicit: JavaScript versus TypeScript; Tailwind CSS v4 versus Global CSS; ESLint versus Biome versus None.
- Keep conditional paths explicit: shadcn/ui requires Tailwind CSS v4; clsx and tailwind-merge are asked separately only when Tailwind is selected without shadcn/ui; the Zod resolver is added only when React Hook Form is also selected.
- Ground output names and paths in the versioned CLI snapshot used by the wizard. Do not invent provider wiring, package names or output files.
- Mobile may scroll horizontally within the category navigator only; the page itself must not overflow horizontally. The selected details panel remains full width.
- Category changes use a short fade/layout transition, with no progress animation or simulated execution. Reduced motion shows content without movement.
- No imagery or background artwork belongs here. The explained packages, providers and file effects are the visual content.

### UI primitives — shadcn generation contract

The shadcn path is optional and is only available when the visitor selects Tailwind CSS v4. The CLI skips the shadcn prompt on the Global CSS path. When enabled, the CLI multiselect initially selects Button and Card; visitors may change that selection, including selecting no components.

The section has two responsibilities:

- Explain the generator's real conditions and output: every shadcn setup writes `components.json` and `src/lib/utils.{ts|js}`; selected component files are written under `src/components/ui/`; the barrel export is written only when at least one component is selected.
- Provide a small component inspector that visually demonstrates the six supported components. Its tab is only an inspection control; it must not be presented as changing the CLI's selection or the generated project.

Package mapping:
- Every shadcn setup adds `clsx` and `tailwind-merge`; the CLI skips their separate prompts when shadcn is selected.
- Button additionally adds `class-variance-authority` and `@radix-ui/react-slot`.
- Separator additionally adds `@radix-ui/react-separator`.
- Card, Input, Label and Skeleton add no component-specific runtime packages beyond the shared shadcn utilities.

The component inspector shows the source path with both language extensions, the exports, the shared packages and any component-specific package. Do not report the inspector's active tab as the selected CLI component list. Make the default CLI selection explicit as Button + Card when shadcn is enabled.

No photograph, screenshot, abstract image or decorative artwork belongs here. The component previews are DOM-rendered examples. Controls in the examples must either perform a clearly local preview action or be disabled; do not imply that a project was generated, saved remotely or installed.

### Real configuration examples — source and asset contract

The three examples are representative selections from the audited CLI snapshot **nextjs-master-setup 0.4.2**, source commit `57365529bf3887129d814f1a00d63b37e27e2ea8`. They are explanatory examples, not preconfigured presets; the CLI choices remain editable.

| Example | Configuration shown | Source-generated architecture paths to preview |
|---|---|---|
| Landing Page | TypeScript, Tailwind CSS v4, ESLint, Hero + Features + CTA, Navbar, Motion, Lenis and Theme | `src/app/{layout,page,providers}.tsx`; `src/sections/{hero,features,cta}/index.tsx`; `src/components/{shared/navbar,shared/theme-toggle,motion/reveal}.tsx`; `src/lib/motion/variants.ts`; `src/lib/lenis/lenis-provider.tsx`. |
| Website | JavaScript, Global CSS, ESLint, About + Contact pages and Navbar | `src/app/{layout,page}.jsx`; `src/app/{about,contact}/page.jsx`; `src/components/{common/button,common/container,shared/navbar}.jsx`; `src/config/site.js`. |
| Dashboard | TypeScript, Tailwind CSS v4, ESLint, Overview + Users + Settings, Redux Toolkit, TanStack React Query and Theme | `src/app/(dashboard)/{layout,overview/page,users/page,settings/page}.tsx`; `src/app/providers.tsx`; `src/components/providers/query-provider.tsx`; `src/store/{store,root-reducer,hooks}.ts`; `src/features/{overview,users,settings}/*.slice.ts`. |

Use the exact file extensions shown by the selected JavaScript/TypeScript path and only list files the architecture writer creates. The dashboard's Redux slices are generated only when Redux Toolkit is selected. React Query and Theme add the corresponding provider wrapper. Avoid implying that a generated preview includes application business logic that the generator does not scaffold.

**Asset decision:** no photograph, stock screenshot, abstract image or parallax belongs in this section. The live DOM file-tree preview is the evidence; keep the CTA SVG reserved for the final CTA only.

### Icon system rules

- Use lucide-react for static interface and concept icons where its restrained shape is the right fit.
- Use `@animateicons/react/lucide` or `@animateicons/react/huge` selectively for meaningful icon interactions. Confirm named exports against the installed package before use; do not replace every static icon or animate every bullet. The Problem section uses the verified `PackageXIcon`, `Trash2Icon`, `WrenchIcon` and `RocketIcon` exports from version 0.13.1.
- Use filled custom SVG geometry for compact controls that should read as solid shapes, especially the theme switch and mobile menu. Do not use thin outline glyphs for these controls.
- Use react-icons/si only for actual brand marks such as GitHub and npm. Do not approximate a company logo with a generic icon. The npm mark uses its recognizable red brand colour.
- AnimateIcons should communicate interaction, not decorate every icon. Keep animations short, hover/focus-triggered and reduced-motion aware; never animate every bullet or card.
- Default icon size: 16px inline, 18px in controls/navigation, 20px in section/category markers. Keep weight and alignment consistent.
- Icon-only controls and external links require a meaningful accessible name, tooltip/title and visible keyboard focus. These names support accessibility; do not add visible duplicate labels just to explain a brand mark.

### Workflow explanation and motion rules

The Workflow section is a static product explanation, not a replay of the terminal and not a second progress UI. Keep its three phases tied to the actual CLI implementation:
1. Collect the visitor's configuration and run preflight checks.
2. Create a staging scaffold, resolve and write the selected architecture, then install the selected package manifest.
3. Validate generated files/imports and build; run TypeScript only for TS projects and the selected ESLint/Biome path when configured; promote only after validation succeeds.

Do not imply the site is executing any of these actions while the visitor scrolls. The interactive terminal is the illustrative prompt replay; the separate CLI recording remains the real execution evidence.

### Scroll-reveal and parallax rules

- Use scroll reveals as editorial pacing on selected sections, not as an effect applied to every element. Prioritize the Problem diagram, comparison, three-phase workflow explainer, capability details, validation pipeline and final CTA.
- Reveal semantic content once when it enters view. Keep the initial offset restrained (about 10–14px), opacity transitions around 420–650ms, and child stagger around 45–75ms. Do not hide meaningful content behind a long sequence.
- Use Motion's `useScroll`, `useTransform` and `useSpring` primitives instead of React state updates on every scroll event. Keep layout stable; animate opacity and transforms, not dimensions.
- The Problem connector trace follows only its own list viewport progress (offsets `["start 0.82", "end 0.42"]`), from 0 to 100%. It is a scroll-reading cue, not simulated task completion, and does not alter labels or node state.
- The Problem artwork uses section scroll progress for a separate ±24px vertical drift; do not make the four manual-setup steps appear completed.
- The Behind-the-generator artwork uses section scroll progress for a ±32px vertical drift. Its three-phase connector and marker states run as a one-time, explicitly labelled illustrative sequence when the rail enters view; the sequence does not depend on the decorative artwork's parallax.
- The CTA artwork uses spring-smoothed vertical section progress: +14px at entry, 0px at midpoint and -14px at exit. Keep scale and rotation fixed; reduced motion fixes the value at 0. The hero has no decorative layer; do not move its headline, body copy, actions, workflow rail or terminal.
- Keep Lenis smooth scrolling subtle and preserve native anchor, keyboard and touch behavior. Do not hijack scroll input or make content depend on scroll velocity.
- Under `prefers-reduced-motion`, render content immediately, keep the Problem connector on its neutral track, show static workflow markers without the auto-play/check transitions, set all decorative artwork translations to 0, and keep the interface fully usable.

## 19. Loader and first-paint behavior

**Do not add a blocking full-screen splash loader to this landing page.** The page is content-led and can render useful server content immediately. A full-screen logo animation would delay the visitor from seeing the product and would make normal page loading feel slower.

The hero has no separate artwork chunk or branded loader. Render the headline, actions and terminal immediately; Motion only enhances their entrance and never blocks access to the content.

No fake percentage, no spinner over the whole page and no loader that waits for npm stats or the video. Use local loading states where they belong:
- npm stats: compact text skeleton, then value or unavailable fallback.
- video: existing poster while media is not loaded.
- interactive wizard: show the first prompt immediately; do not hold the terminal behind a global loader.

Under reduced motion, skip the hero entrance and show the complete static terminal transcript. The loader must never prevent keyboard or screen-reader access to the page.

## 20. Theme first paint and circular view transition — implemented 16 December 2026

The theme switch uses a synchronous palette update with a browser-native View Transition reveal. The new theme becomes active in the update callback; a Web Animations API clip-path then expands the incoming page snapshot from the theme-toggle position. Keep the current instant theme behavior. Do not add a delayed palette update or a whole-page color tween.

### Single source of truth and first paint

- The custom `ThemeProvider` in `src/lib/theme/theme-provider.js` owns the saved preference, system preference, cross-tab synchronization, root theme attribute and native `color-scheme`.
- Keep `public/theme-bootstrap.js` as the single early first-paint script. It reads the saved `theme` preference or system color preference and applies the root `light` / `dark` class and `color-scheme` before the page paints.
- `setTheme` persists the selected value and synchronously applies the resolved root class and `color-scheme` before notifying React subscribers.
- Use `useLayoutEffect` to reconcile provider state with the root after cross-tab storage changes or operating-system preference changes.
- `ThemeToggle` owns only the interaction and reveal origin. It calls provider `setTheme`; it must not independently mutate root classes or native `color-scheme`.

### Circular reveal interaction

- On activation, read the toggle's viewport centre from its bounding rectangle and calculate the distance to the farthest viewport corner. Use that distance plus a small safety margin as the ending circle radius; do not use a fixed radius that could leave a corner uncovered on wide/tall screens.
- When supported and motion is allowed, wrap the provider update in `document.startViewTransition(() => setTheme(...))`. The provider synchronously applies the new class and color scheme inside that callback.
- Wait for `transition.ready` so the browser has created the snapshot pseudo-element tree. Then call `document.documentElement.animate(..., { pseudoElement: "::view-transition-new(root)" })` to animate the incoming snapshot from `circle(0px at x y)` to the calculated full-viewport radius.
- The new snapshot is the incoming theme layer: dark expands over light, and light expands over dark. The outgoing snapshot remains still underneath until fully covered. There must be no small padded circle flash or simultaneous crossfade.
- Set `::view-transition-image-pair(root)` to `isolation: auto`. Set both old and new snapshot pseudo-elements to `animation: none`, `mix-blend-mode: normal` and `display: block` to disable the default crossfade. Do not put the reveal in a competing CSS keyframe.
- Use approximately 560ms with `cubic-bezier(0.16, 1, 0.3, 1)`. Calculate the radius per click from the toggle position and current viewport.
- Rapid repeated activation must use the latest requested theme, never apply a stale callback destination, and leave the control responsive.
- When View Transitions or the Web Animations API pseudo-element option is unavailable, apply the theme immediately with no delayed fallback fade.
- Under reduced motion, skip the View Transition and apply the theme immediately.

### Styling and motion boundaries

- Do not transition every color-bearing element across `main`. The old `.theme-transitioning` mechanism remains removed.
- The only global transition styling is the minimum native `::view-transition-*` pseudo-element treatment required to keep the snapshots opaque and prevent their default crossfade. The circular clip itself is started from `transition.ready` in the toggle component.
- All actual application surfaces and colors continue to use the existing theme tokens and Tailwind CSS v4 utilities. Keep the existing Carbon/Ink terminal, CTA and footer surfaces intentionally stable.
- Native inputs, selects, browser controls and scrollbars follow the synchronously updated `color-scheme`.
- The theme glyph uses a short independent Motion settle and never blocks the root theme change.

### Verification

- [ ] Saved Light, Dark and System preferences resolve before first paint on a hard reload.
- [ ] Light → Dark reveals an expanding dark snapshot from the actual toggle position.
- [ ] Dark → Light reveals an expanding light snapshot from the actual toggle position.
- [ ] The new circle reaches every viewport corner at common and ultrawide aspect ratios.
- [ ] The outgoing snapshot stays opaque underneath; there is no default crossfade, padded flash or blank frame.
- [ ] Rapid repeated clicks always settle on the latest requested theme.
- [ ] Browsers without View Transition/pseudo-element animation support switch immediately without an error.
- [ ] Reduced-motion mode skips the reveal and updates immediately.
- [ ] Cross-tab storage and OS preference updates reconcile before paint.
- [ ] Fixed Carbon/Ink sections and terminal surfaces do not flash.
- [ ] No hydration-dependent blank control, global color tween, nested icon flicker or layout shift appears.

Source implementation: `src/lib/theme/theme-provider.js`, `src/components/shared/theme-toggle.js`, `src/app/globals.css` and `public/theme-bootstrap.js`.

## 21. Footer composition and closing motion

The CTA and footer form one continuous Carbon/Ink closing surface, but the footer has its own composition and one short entrance sequence. It is not a second CTA and not another logo treatment.

**Desktop**
- Keep one wide content container and three aligned zones: existing brand block at left, three navigation groups in the middle, decorative architectural study at right.
- Use a flexible grid with a readable minimum width for the brand and navigation. The art owns its own column and never sits behind link text.
- Keep the artwork landscape-oriented and weighted toward the right edge. Use offset structural planes and open edges to create depth; leave generous negative space around the logo and navigation.
- The footer begins immediately below the CTA on the same Carbon surface. Preserve the fine separator at the boundary.
- Draw a second, low-contrast horizontal divider beneath the upper footer composition; it should lead the eye into the final metadata row.
- Footer bottom row contains the existing copyright, MIT License information and back-to-top control.

**Tablet**
- First row: brand left, artwork right.
- Second row: Product, Resources and Community in three readable columns when width allows; otherwise allow the final group to wrap without compressing links.
- Keep the artwork clear of the first row's text and keep navigation links in normal document flow.

**Mobile**
- Brand block first, using the existing Logo component without changing its identity.
- A short, wide crop of the architectural artwork follows; it is a decorative scene, not an emblem and not a button.
- Navigation uses two columns, with Community flowing naturally to the next row.
- Bottom metadata wraps naturally. Back-to-top remains a small labelled/icon control.
- No newsletter form, unrelated social feed, giant logo or large decorative gap.

**Reveal sequence**
1. The footer starts once when its main scene enters the viewport; page scrolling never scrubs the reveal.
2. The existing brand block enters with a small opacity/vertical settle.
3. Navigation group headings appear, then their links reveal in a short nested stagger.
4. The architectural planes fade into place while the open structural edges draw with Motion path-length animation.
5. The low-contrast divider extends horizontally; copyright/license and back-to-top finish the scene.
6. All elements remain still after completion. No looping, parallax, scroll-linked artwork movement or repeated per-link reveal.

**Brand / artwork boundary**
- The Logo component remains the only mark. Its future redesign is outside this footer task.
- `FooterArchitectureArt` is a separate, non-brand, footer-only illustration. Never reuse it as a favicon, app icon, wordmark lockup or standalone symbol.
- Keep the illustration asymmetrical and wide, with no enclosing silhouette, central medallion, repeated six-face structure or monogram-like geometry.

Use the existing footer data module as the source for every link URL and label. Preserve destinations; do not invent documentation, social or support URLs. All static presentation uses Tailwind CSS v4 utilities; all reveal and SVG drawing use the existing Motion package. No new CSS selectors, keyframes or dependencies are permitted. Reduced-motion users see the complete settled composition immediately.

## 22. Responsive and interaction verification for the revised page

In addition to the global responsive/accessibility checklist, explicitly inspect:

- Hero copy/terminal balance at 1440px, 1280px and 1024px; full-width terminal reflow at 768px and 360px.
- No duplicated browser wizard or second terminal below the hero.
- Problem photo crop, masked text contrast, horizontal desktop trace and vertical mobile trace.
- Active problem-step icon as the visitor scrolls, plus hover and keyboard-focus playback.
- Comparison image masks and side-by-side alignment; stack order and image crops on mobile.
- Workflow rail connector alignment, one-pass perimeter draw, active icon autoplay plus hover/focus behavior in horizontal and vertical modes.
- Real-configuration file tree and paths without clipping, with no repeated selector/tab controls.
- What-shapes-output pinned Inputs → Resolve → Write rail, reverse-scroll tracking, stage reveals and the unadorned light-theme reading surface.
- UI specimen legibility and useful tap targets without tiny form controls.
- Video 16:9 ratio and chapter tap targets.
- Combined validation/reliability diagram readable as one source-backed section.
- CTA-to-footer continuity on narrow devices.
- Saved Light/Dark/System first paint, rapid toggles, cross-tab preference and native control colors.
- Keyboard focus, touch states, prefers-reduced-motion and no horizontal page overflow at 360, 390, 430, 768, 1024, 1280 and 1440px.

The wizard prompt order and branch rules remain audited for factual accuracy, but there is no landing-page back/next/pause/resume wizard interaction to test.

## 23. Implementation sequence updated for the whole-page revision

1. **Lock this design map and asset manifest.** Confirm the 13-section order, removed/replaced standalone sections, the four Pexels candidates, their local file names, motion rules and responsive compositions.
2. **Fix theme foundation first.** Remove duplicate root-class ownership from ThemeToggle, make the control hydration-stable, narrow the global transition selectors, and verify saved Light/Dark/System first paint plus smooth switching.
3. **Acquire and prepare the selected background images.** Download original source files, document source/creator/license/retrieval date, create optimized local WebP/AVIF assets and validate the desktop/tablet/mobile crops.
4. **Rework The work before the work.** Replace the rough SVG layers with the selected Pexels photo, implement scroll-active marker/icon state and preserve hover/focus playback.
5. **Recompose Two approaches.** Use the two distinct photo backdrops and matched evidence without cards or a duplicated cleanup sequence.
6. **Repair Behind the generator motion.** Verify the one-pass perimeter draw, connector fill, number-to-check transition and active + hover/focus AnimateIcons controller.
7. **Turn Real configurations into an editorial output showcase.** Remove the selector-form appearance; present Landing Page, Website and Dashboard as static, distinct examples grounded in the current CLI snapshot.
8. **Consolidate What shapes the output.** Merge the useful Conditional Generation and Capabilities evidence into one architecture explanation with the model photo. Remove the standalone wizard and category navigator.
9. **Recompose UI primitives as a specimen sheet.** Preserve the six supported primitives and Tailwind CSS v4 eligibility; remove the interactive form/tab inspector.
10. **Merge Validated output and reliability.** Preserve every audited CLI fact while combining pipeline and recovery into one section.
11. **Audit the complete page at desktop, tablet and mobile.** Check visual rhythm, repeated patterns, alignment, no horizontal overflow, image crops, focus/touch behavior, reduced motion and theme transitions.
12. **Verify without feature loss.** Build and test the existing application; preserve SEO, metadata, npm stats, PWA/service worker, video and chapter behavior, real external links and all source-backed claims.

Do not begin a section implementation until its image source, desktop layout, mobile crop, layer order, active/hover icon behavior and reduced-motion behavior are defined in this document.

## 24. Design sign-off checklist

- [ ] The 13-section product story is implemented in the order defined in §18.
- [ ] The hero contains the only terminal replay; no standalone configuration wizard remains below it.
- [ ] Each section has a distinct layout, alignment and visual purpose; repeated card grids, forms and selectors have been removed.
- [ ] The work-before-work photo is locally hosted and replaces the rough setup SVG artwork.
- [ ] Two approaches uses the selected manual-workspace and geometric-facade image layers with readable overlays.
- [ ] What shapes the output uses the locally hosted architectural-model photo and one cause/effect architecture map.
- [ ] Only the three explicitly mapped photo sections use downloaded photo backgrounds (four photos total); all other sections use product evidence, diagrams, typography or video.
- [ ] Source page, creator, license and retrieval date are recorded for every downloaded photo.
- [ ] The work-before-work active step icon animates from scroll state and also on hover/focus.
- [ ] Behind-the-generator active phase icon animates automatically and also on hover/focus; its border draws once around the marker and does not rotate endlessly.
- [ ] Completed workflow numbers become checkmarks only in the clearly labelled illustrative workflow.
- [ ] AnimateIcons controlled refs are wired to both active state and hover/focus; reduced motion is respected.
- [ ] Real configurations show Landing Page, Website and Dashboard without a second configuration form.
- [ ] What shapes the output combines conditional and capability consequences without duplicated option groups or tabs.
- [ ] UI primitives are a visual specimen sheet, not a second interactive form.
- [ ] Validation and reliability are combined while preserving the audited staging, integrity, build, conditional quality-gate and failure-handling facts.
- [ ] There is exactly one npm trust strip after the hero; the footer keeps only relevant resource links.
- [ ] Theme preference resolves before first paint; switching affects the whole page smoothly without duplicated class mutation, flicker or blank theme controls.
- [ ] Fixed Carbon/Ink terminal, video, CTA and footer surfaces remain intentional during theme changes.
- [ ] Desktop/tablet/mobile alignment, safe text overlays, keyboard focus, touch targets and no-horizontal-overflow pass.
- [ ] Reduced-motion users receive the full information without autoplay, parallax or long entrance transitions.
- [ ] Existing SEO, PWA/service worker, metadata, npm stats, real CLI video and chapter navigation remain intact.
- [ ] No component implementation was changed during the planning/documentation pass; implementation begins only against this approved map.


---

## 25. Scroll motion and sticky-scene authority — 15 December 2026

The page-wide motion plan has been reworked because the earlier implementation used too many similar small fade-and-rise reveals. The next motion implementation must not add effects section by section without an interaction model.

**The implementation-ready specification is now [scroll-motion-choreography.md](./scroll-motion-choreography.md).** It is the authority for:
- The page-wide motion budget and which sections intentionally remain still.
- Section-specific scroll triggers, entrance behavior, parallax ranges and reduced-motion behavior.
- The desktop sticky narratives in **Behind the generator** and **What shapes the output**, including sticky containment constraints and mobile/reduced-motion fallbacks.
- Reader-driven progress in **The work before the work**, diagram connector reveals and image placement.
- Pexels image choices, exact direct CDN URLs, crop purpose and delivery fallback.
- Source-file mapping, phased implementation order, QA checklist and definition of done.

This section supersedes any conflicting *motion behavior* in §§7, 16 and 18–24. It does not supersede the audited CLI behavior, the approved page order, the brand tokens or product-accuracy constraints. Do not interpret this revision as permission to add animation to every section. The npm trust strip, Real configurations and CLI recording remain intentionally quiet. The footer is the one bounded closing scene: one viewport-triggered architecture/content reveal, then stillness. UI primitives follows its separate, bounded bento-specimen motion plan in the latest section revision below.



---

## 26. Visual direction correction — autonomous process loop and contextual imagery

**This revision overrides conflicting motion/image details in earlier sections of this document and in the prior asset manifest.** It is aligned with the updated code in the manual-setup section.

- **The work before the work is autonomous, not scroll-scrubbed.** Its four-step connector fills continuously on a 10.4-second loop. The active icon and brass perimeter advance through the four stages and repeat. Scroll only starts the loop on first viewport entry; scroll position never determines the active stage or progress.
- The loop restarts with a visually hidden connector reset. It never turns stage numbers into completion checkmarks. Reduced motion shows the complete static sequence and disables automatic playback.
- Remove the earlier notebook/pen photo concept. Use the verified Pexels IDE/Git-history photograph because it directly represents source files and repository setup work.
- Use the verified Unsplash geometric concrete-module photograph on the structured side of the comparison. Pair it with an original fragmented file/config pattern on the conventional side.
- Use stronger section-specific image and pattern layers instead of faded wallpaper. The image itself stays visible; text contrast comes from local gradients/scrims, not low global opacity. Light and dark themes each get a deliberate treatment.
- The complete image/pattern map, source links, direct CDN URLs, responsive crops, theme contrast and asset-delivery caveats are recorded in [asset-manifest.md](./asset-manifest.md). The detailed behavior and QA acceptance rules remain in [scroll-motion-choreography.md](./scroll-motion-choreography.md).

This revision does not authorize generic imagery across every section. Hero terminal, real configurations, workflow, CLI recording and validation continue to use product-owned UI, diagrams, patterns or source evidence where stock photography would weaken the story.



---

## 27. Two approaches — full-scene frosted glass composition

The comparison uses one continuous visual scene per side. Its image/pattern remains behind the copy, but a frosted information plane separates the text from the detail:

- Each article's full area is backed by its own visual: the manual file/configuration collage or the structured geometric facade photo.
- A translucent information plane sits inset within the article, covering the heading, description and all six evidence rows. It uses a 72–78% theme-raised surface mix, 24px backdrop blur, a fine border and 4px radius.
- The image remains visible around the glass edge and softly through the blurred surface. The plane must stay sufficiently opaque and blurred for readable copy in both light and dark themes.
- Manual media reveals left-to-right; structured media reveals right-to-left. The glass plane lifts by 16px, then the six rows stagger at 55ms. Each side reveals once and never scrubs with scroll.
- The section is not pinned. Reduced motion renders the complete composition immediately.

The implementation and QA criteria are in [scroll-motion-choreography.md](./scroll-motion-choreography.md) §4.5; the image source and crop/theme rules remain in [asset-manifest.md](./asset-manifest.md).

---

## 28. What shapes the output — pinned architecture trace

The section now presents its cause/effect story as a desktop scroll scene rather than a dense diagram over decorative artwork:

- Remove the background grid/radial artwork and the modular-building photo. The section uses a quiet solid surface so no pattern competes with the light-theme copy.
- On desktop, pin a compact numbered Inputs → Resolve → Write rail below the fixed header while three concise stage blocks scroll through the adjacent reading column.
- Bind the connector fill to the section's own scroll progress. Highlight the current stage as it enters the reading area; reverse both states naturally on upward scrolling. Keep numbered nodes, not completion checkmarks.
- Show the consequence mappings and complete capability index below the pinned scene as separate scroll-reveal groups. Preserve every capability detail and output path.
- At tablet/mobile and for reduced-motion users, turn off sticky positioning and retain the full stage sequence in normal reading order. All information must remain available without motion.

The exact interaction, sticky-safety constraints and QA pass conditions are in [scroll-motion-choreography.md](./scroll-motion-choreography.md) §4.8.

## 29. Capability architecture stories — pinned progress and frosted chapter scenes

The capability index follows the pinned Inputs → Resolve → Write trace and the concrete consequence band. Keep all five source-backed categories and all 17 choices, presented as five sequential reading stories rather than one long catalogue.

**This section uses a pinned progress rail on the left and scrolling chapter panels on the right.** The right-hand panel has a chapter-specific photograph behind its frosted glass content plane. The photograph changes with the active chapter. There is no image-backed visual stage on the left.

### Chapter imagery and meaning

| Chapter | Category | Choices | Background image meaning |
|---|---|---:|---|
| 01 | Build / Foundation | 5 | **Concrete construction blocks** represent the project's underlying structure and foundation. [Ellis Lee — Unsplash](https://unsplash.com/photos/a-close-up-of-a-building-made-of-concrete-blocks-j4t4CpMuRdQ). |
| 02 | State & data | 3 | **A network patch panel and organized fiber connections** represent separate but connected data paths. [Brett Sayles — Pexels](https://www.pexels.com/photo/panel-cables-on-panel-patch-server-4330787/). |
| 03 | Experience | 3 | **Flowing white fabric/render** represents motion and interaction without dark neon trails. [Steve A Johnson — Pexels](https://www.pexels.com/photo/white-digital-image-in-close-up-shot-9841363/). |
| 04 | Forms | 2 | **A paper form being completed on a clipboard** represents input handling and validation. [Tima Miroshnichenko — Pexels](https://www.pexels.com/photo/a-person-filling-up-a-form-on-a-clipboard-6169648/). |
| 05 | UI | 4 | **A minimalist wall switch/control** represents purposeful interface controls and primitives. [FOX — Pexels](https://www.pexels.com/photo/industrial-light-switch-on-minimalist-wall-38101249/). |

Images are selected for their subject meaning. Do not substitute a generic house/building for State, Experience, Forms or UI. Preserve each subject's recognizability through restrained warm grading.

### Desktop composition — ≥ 1024px

- Use a two-column layout inside the existing page Container: a narrow left progress rail (approximately 32–34% of the available width) and a wider right chapter column (approximately 66–68%).
- The left rail remains **sticky below the site header** for the full five-chapter story. It contains a short introduction, one connected vertical progress line and five numbered circular markers with category labels and choice counts.
- The progress line fills from top to bottom using the capability story's own scroll progress. Each chapter's circular ring fills according to that chapter's local scroll interval. The active marker and label update as that chapter crosses the central reading zone. Both line and rings reverse naturally on upward scrolling.
- The sticky rail's grid parent must stretch to the full height of the right chapter column. Do not use align-items: start on the two-column story grid; it makes the sticky child no taller than its own content and prevents a real pinned interval.
- The right column contains five separate chapter scenes. Each scene uses its chapter-specific image as the outer background, with an inset frosted glass panel containing all explanatory content.
- Set the frosted panel to approximately 90% raised-surface opacity in light mode and 94% in dark mode, with 20–22px backdrop blur, a fine border and a 3px radius. The photo remains visible around the panel edge and softly through the glass, but the text plane stays clearly readable.
- As the active chapter changes, bring its background image from a quiet resting opacity to full visibility over approximately 600ms. Do not animate the whole panel's position, zoom or scale. The image is contextual atmosphere, not a second content layer.
- Keep every capability name, full description, effect label and exact output path inside the frosted plane. Long package paths must wrap; never allow a row to force the right column wider than its grid track.
- Use minmax(0, ...) for both grid columns and all nested grid tracks. The section background stays within its Container width; no 100vw breakout or negative horizontal offset.

### Progress behavior and semantics

- The left vertical connector means progress through the five capability chapters, not generator execution.
- Each circular outline retains its number. The ring fills locally as its associated chapter moves through the reading area; previous chapters remain full, the current ring advances, future rings remain empty.
- Never replace a number with a checkmark, show a fake success state or imply that a project has been generated.
- Determine the active chapter with a narrow central reading zone and one Intersection Observer. Do not update React state on every scroll frame.
- Use Motion scroll values for connector and ring strokes. No timer, auto-advance, percentage counter or scroll snapping.
- The right-side background image transition follows the semantic active chapter and eases over 600ms.

### Responsive and reduced motion

- At widths below 1024px, disable the sticky left rail. Keep the full chapter order and render each chapter's matching image behind its own frosted glass panel; show a local numbered ring in the chapter heading.
- Below 768px, reduce the image area and panel inset, stack the source/output row regions, and preserve enough contrast for all descriptions. Keep the image behind the panel, never directly behind the text.
- Under reduced motion, keep the five background images and all content visible, disable scroll-linked line/ring animation and image opacity transitions, and show static numbered markers.
- Check 1440, 1280, 1024, 768, 390 and 360px widths, plus a short desktop viewport. Verify no horizontal scroll or overlapping column content.

### Acceptance checks

- The left stepper visibly stays pinned while the right-side five chapter scenes scroll, then releases at the end of the capability story.
- The vertical line fills through the five steps; each circular ring fills on its own chapter range; both reverse on upward scroll.
- All 17 choices and their complete details/effect/output mappings remain present.
- Every chapter has the correct background photograph beneath its frosted reading panel.
- The active chapter image transitions smoothly without covering or distracting from content.
- Light and dark themes retain readable foreground contrast.
- The story grid does not exceed the page Container or overlap horizontally.
- Mobile and reduced-motion users receive the same information in normal flow.
- No image-backed left visual stage, full-width SVG map, random shape field, parallax, tabs or second configurator remains.

Implementation and motion details are in [scroll-motion-choreography.md](./scroll-motion-choreography.md) §4.8.


---

## 15 December 2026 — Capability story implementation revision

The capability library is implemented as a responsive five-chapter reading scene. This revision supersedes earlier capability-library layout notes where they conflict.

### Desktop (1280px and wider, viewport height 760px or greater)
- Use one shared, pinned image viewport on the right. All five chapter-specific photographs are layered inside this viewport with identical sizing and crop behavior.
- Crossfade the active photograph over approximately 580ms. The active chapter is derived from the chapter reading zone; do not attach a separate moving image to each desktop chapter.
- Five frosted-glass content panels move through the same reading plane and overlap sequentially. Their individual chapter wrappers provide bounded sticky behavior so the stack reverses correctly when scrolling upward.
- Keep the left reading-progress rail pinned only for the duration of the capability story.
- Progress rings sit on discrete nodes. Draw connector segments only between nodes; never use one uninterrupted line behind transparent circle centers.
- The active node has a solid brass background with a contrasting number and outer progress stroke. Previous chapters keep a complete brass ring; upcoming chapters remain unfilled.
- The shared scene is behind the glass panel. Use 92% raised-surface opacity in light mode and 95% in dark mode with a 24px blur. Keep all chapter copy and output paths on the glass plane.

### Tablet (768–1279px)
- Use a horizontal, sticky five-chapter navigator below the page header.
- Render chapter-specific imagery at the top of each chapter reading plane. The image remains a supporting scene, not a background below paragraphs.
- Chapters use normal flow; disable the desktop stacked sticky cards and shared image viewport.

### Mobile (below 768px)
- Remove sticky navigation and the shared image viewport.
- Show a compact five-segment chapter indicator, current chapter label and the filled active chapter ring beside each chapter heading.
- Place the chapter-specific image above its frosted content panel. Keep the complete descriptions and generated output in normal flow.

### Content and motion constraints
- Preserve all 17 capability choices, their full descriptions, effect labels and generated output strings.
- Preserve Inputs → Resolve → Write and the four concrete cause/effect examples. Present the three phases as a compact three-column editorial sequence, not a second pinned rail.
- Image transitions use opacity and a restrained 1.025-to-1 scale settle only. No horizontal image movement, parallax, viewport breakout or decorative pattern.
- The chapter observer must update when scrolling in either direction. The connector segments and chapter rings use scroll-linked motion values; React state changes only when the active chapter changes.
- At short desktop viewport heights, disable stacked sticky cards to keep all copy reachable without an inner scroll trap.


### Stacking refinement
- Consecutive desktop chapter tracks overlap by 12svh. The later panel has the higher stacking layer and enters over the preceding fully opaque glass panel.
- Inactive glass panels remain opaque; do not fade their copy and allow the image to show through text. The image crossfade remains independent underneath the content stack.


---

## 15 December 2026 — Capability reading scene: single pinned panel

This is the authoritative capability-library layout. It replaces the prior implementation that used five independently sticky chapter cards.

### Desktop (1280px+ and viewport height 760px+)
- Two-column reading composition: pinned progress rail at left; one pinned image/content stage at right.
- The right stage owns one shared image viewport. Five chapter-specific images are layered in that viewport and crossfade as the active chapter changes.
- Exactly one frosted-glass capability panel is mounted in the stage at a time. Its heading, summary, five/three/etc. capability rows and generated output change with the active chapter. Do not stack five sticky cards.
- A separate sequence of five equal-height, non-visible chapter trigger zones supplies scroll length and drives the active chapter. It has no content of its own.
- The progress rail and right stage are siblings in the same tall grid row. Each sticky element has the same top offset and stays pinned only while the trigger sequence exists.
- Five circular progress nodes are joined by four dedicated connector segments. The segments never pass through the ring centres. The active node has a filled brass surface and a contrasting number; its SVG outer ring fills during the current chapter.
- Use a 92% raised surface opacity and 24px blur in light mode; 95% in dark mode. Keep image grading calm and retain strong text contrast.

### Tablet (768–1279px) and short-height landscape desktop
- Disable the desktop sticky stage and hidden trigger sequence.
- Show a sticky horizontal five-chapter navigator with compact filled/unfilled circles and a separate five-part progress line.
- Render all five actual chapter panels in normal document flow, with the matching chapter photograph above and behind the lower glass-panel edge.

### Mobile (below 768px)
- No sticky navigation, sticky scene or stacked panels.
- Show only the current chapter label and five-part compact progress strip.
- Keep the chapter ring beside its heading, with a brass-filled active center.
- Render one image followed by its own frosted panel for each chapter.

### Motion and content
- Desktop active state uses an IntersectionObserver reading zone and works in both scroll directions.
- Image crossfade: 580ms, opacity plus a restrained scale settle. Content panel change: short opacity/vertical entrance; no layout-wide movement.
- At all sizes, preserve all 17 options, full descriptions, effect labels and output paths.
- Inputs → Resolve → Write remains a compact three-column explanation above the library; it does not add a second pinned rail.
- No individual chapter panels are sticky on their own. Do not use 100vw breakout, parallax or nested scroll containers.


---

## Capability sticky-card correction — 15 December 2026

The single shared stage was replaced after it did not produce the expected visible sticky reading behavior in the browser. The current desktop implementation uses five real sticky chapter cards as direct children of one tall, non-clipping chapter column.

- The left progress rail is sticky within the full-height two-column story row.
- Each right-side chapter card is sticky, with a per-chapter top offset so later cards enter slightly lower and layer above previous cards.
- Every card owns its semantically matched chapter image as a full-card background. The image transitions its opacity/scale as that card becomes active; the glass foreground remains readable and opaque.
- A normal-flow 1px sentinel before each sticky card activates the corresponding progress node. The observer must watch sentinels, not sticky cards, because pinned cards can remain intersecting simultaneously.
- The progress connector is split into four explicit segments; the active circle is filled brass with a contrasting number and animated outer ring.
- The desktop sticky layout begins at 1200px width and 700px height. Tablet uses a sticky horizontal navigator and normal-flow chapter cards. Mobile uses a compact chapter strip and normal-flow cards.
- No overflow clipping, scroll container, or transform is permitted on the chapter-stack ancestors; those can change the sticky scroll container or containing block.
- Content, choice counts, full descriptions, effect labels and generated output strings remain unchanged.


### Responsive observer correction
The active chapter observer switches targets with the desktop breakpoint: desktop observes the 1px normal-flow sentinels preceding the sticky cards; tablet/mobile observe the visible normal-flow chapter articles. Hidden desktop sentinels must never be used to drive responsive progress state.


## Capability navigator refinement — 15 December 2026

The left pinned chapter navigator is a transparent page-level guide, not a second card or dark panel.

- Remove all background fills, borders, shadows and backdrop filters from the desktop, tablet and mobile progress container. It must sit directly on the capability section surface without a hard rectangular edge.
- Remove the generic “Reading progress” eyebrow, the “Five steps. One considered foundation.” headline, its explanatory paragraph and the redundant “Currently exploring” label. The section heading already explains the five-chapter capability map; the navigator should only identify the chapters.
- Use five compact square-cornered chapter markers. The active marker alone receives a solid theme-aware brass fill and contrasting index. No circular shape, perimeter border, SVG ring or outer glow. Completed and upcoming markers remain unfilled; their text colors distinguish state.
- Keep the narrow connector between markers as the only continuous progress trace. Its fill follows the chapter reading position and does not cross the marker faces.
- Keep the right-hand chapter card as the only glass/background panel in this two-column scene. Its theme-aware frosted surface protects the copy over the atmospheric photograph.
- Chapter headings describe the actual capability group: project foundation, application data, interface behavior, form handling and interface system. Avoid generic motivational language.
- Tablet retains its horizontal chapter index without a background panel; mobile retains the compact chapter indicator and progress bars in normal flow.


## Capability section composition correction — 15 December 2026

The capability section is a two-column reading scene with one persistent vertical chapter navigator and a stack of opaque chapter cards.

- The section uses the same `--background` token as the page. Do not introduce a second gradient, dark band, or tinted pseudo-element behind the capability library.
- Keep the navigator vertical at desktop, tablet and mobile. The five labels and choice counts remain readable beside the markers.
- Use square step markers: completed chapters show a brass check; the active chapter uses a solid brass square with a contrasting number and no halo/ring; upcoming chapters use an understated outlined square.
- The connector is a thin vertical track between the marker squares. Its brass fill follows the chapter scroll position and must never cross a marker.
- Keep the desktop navigator sticky alongside the chapter stack. On tablet/short desktop, retain the vertical rail while releasing the sticky card stack. On mobile, keep the rail vertical above the normal-flow chapter cards.
- Each right-side chapter is one opaque `--surface-raised` card. Do not use translucent panel fills or backdrop blur on body copy; underlying chapter content must never be visible through the current card.
- Remove the full-bleed photo behind the text. Place the chapter photograph in a dedicated, bounded thumbnail beside the heading so it cannot lower text contrast or show through stacked cards.
- Remove nested panel borders. The outer chapter card is the only card surface; the heading, choice rows and output blocks remain inside it.
- Preserve all 17 capability choices, their descriptions, effect labels and generated-output mappings.
- Keep chapter titles concrete and capability-specific rather than motivational.

**Acceptance checks**
1. The section background matches the surrounding page in light and dark themes.
2. The left tracker stays vertical and transparent at every breakpoint.
3. Completed, active and upcoming steps are visually distinct with square markers; the active step is brass-filled with no circular ring.
4. The current chapter card is fully opaque. No text, border or image from a lower card is visible through its content.
5. Chapter photography is isolated from copy in its own bounded visual.
6. Desktop sticky cards still hand off in both scroll directions; tablet/mobile chapter cards remain in normal flow.


## Capability section: three-column active-visual reading layout — 15 December 2026

The capability story no longer uses sticky stacked content cards. The five chapter descriptions are read in normal document flow while one shared visual stays pinned on the right.

- Desktop (1200px and wider, viewport height at least 700px): use three columns — vertical chapter rail, normal-flow chapter content, sticky image stage. The image stage is bounded by the capability section and stays at the right-hand reading position while content scrolls.
- The left navigator uses the available section/viewport height. Its five steps are vertically distributed with the connector segments expanding to fill the space. Keep the rail transparent, preserve readable labels/counts, and use the existing square states: completed check, brass-filled active step, outlined upcoming step.
- The center content is a simple editorial flow. Chapter articles are not sticky, do not overlap, do not share a stacking context for handoff, and do not depend on z-index offsets. Separate chapters with whitespace and a subtle divider.
- The right visual is a single shared stage containing five preloaded image layers. Only the active chapter image is visible; image opacity and scale transition smoothly on active chapter change. Keep the chapter caption below the image, never over image detail.
- The active chapter is derived from the chapter article currently crossing the center reading zone. The progress rail, image and caption all use this same active state.
- Tablet (768–1199px): retain the vertical labelled step rail at left and normal-flow content at right. Hide the shared sticky visual stage and place each chapter image in a small bounded thumbnail beside its heading so the reading column remains wide enough.
- Mobile (below 768px): use a narrow vertical marker rail at the left of the normal-flow chapter content. Keep labels in the chapter headings, not repeated in the narrow rail. The tracker uses viewport-height spacing and square markers. Put each chapter image as an inline landscape visual below its heading; no sticky image stage or horizontal stepper.
- Short viewports release sticky positioning so the rail and right visual never collide with the header or run out of available height.
- All five stories, all 17 choices, descriptions, effect labels and generated output examples remain unchanged.

**Acceptance checks**
1. Desktop content scrolls normally with no card stacking or text overlap.
2. One image stage remains sticky at the right side of the capability section and crossfades when the active chapter changes.
3. The vertical rail uses the full available height with steps spaced evenly; its connector fill is synchronized with section scroll.
4. Tablet keeps a vertical labelled rail, normal content flow and compact per-chapter image thumbnails.
5. Mobile keeps a vertical marker rail beside content and places images within each chapter; there is no horizontal tracker.
6. The shared visual stage releases at the capability section boundary and in short viewports.


## Capability image-behind-panel correction — 15 December 2026

The capability section uses one right-side image background behind the scrolling chapter panels. The image is not a separate side column.

- Desktop: use two columns only — a full-height vertical progress rail on the left and one right-side reading scene.
- Inside the reading scene, the background image stage and normal-flow chapter list share the exact same grid area. The stage is sticky at the section's header-safe top offset; chapter panels scroll over it in normal document flow.
- The active chapter controls the shared image stage. Crossfade between the five chapter photographs with a calm opacity transition and subtle scale settle. Keep the stage pinned until the capability scene ends.
- Every chapter's content panel is the foreground layer over the image. Use a theme-aware frosted surface with enough opacity and blur to keep headings, descriptions, choices and package outputs fully readable. No previous chapter content is underneath; only the single shared image stage is visible through the panel.
- Do not place a separate image column beside the content and do not duplicate images inside the chapter panels. The image is the background of the right reading scene.
- The left rail remains transparent and vertical. Its five step markers and labels are evenly distributed using the available viewport height; the independent connector segments fill the gaps.
- Tablet retains the two-column left-rail/right-scene composition. Reduce the pinned stage height and keep chapter panels comfortably opaque.
- Mobile retains a narrow vertical marker rail beside the content. The same shared image layer stays behind the normal-flow panels with a shorter sticky height and stronger surface opacity. Do not convert the rail to horizontal.
- Short desktop viewports release sticky behavior to avoid collisions with the header.

**Acceptance checks**
1. Exactly two columns are present: vertical progress and the right reading scene.
2. The right image visibly sits behind the current chapter panel and remains pinned as chapter content scrolls.
3. The image crossfades when the active chapter changes; no separate image column or duplicate chapter thumbnails remain.
4. Chapter panels scroll normally, never stack over previous chapter text, and preserve readable content in both themes.
5. The left stepper fills the available vertical space and stays aligned with the chapter sequence.
6. Tablet and mobile retain the same image-behind-panel concept with their responsive rail and stage sizing.

---

## 15 December 2026 — Capability marker border-trace correction

This is the current capability navigator marker behavior and supersedes earlier notes that describe active circular rings, a solid active fill, number replacement, or checkmark animation.

- Keep five square markers with their chapter numbers continuously visible in the centre.
- When a chapter becomes active, draw one brass rectangular perimeter clockwise through 360°. Reuse the same Motion SVG `rect` path-length animation as the four-step sequence in **The work before the work**: `pathLength` 0 → 1, linear, 0.86 seconds.
- The active marker uses the animated SVG stroke as its only visible border. Do not layer a second visible border, circular ring, fill sweep, number fade, checkmark, or success state over the number.
- Completed markers keep a quiet brass-tinted border and number; upcoming markers remain neutral. The vertical connector remains the actual scroll-linked progress indicator and reverses naturally when scrolling upward.
- Under reduced motion, render the active perimeter in its completed static state without animating it.
- Keep the marker size and its alignment unchanged across desktop, tablet and mobile. Do not change the pinned rail, the normal-flow chapter content, or the shared image-behind-panels behavior.


---

## 15 December 2026 — UI primitives full-width bento revision

This revision supersedes the earlier two-column configuration-rail/specimen-workspace composition and the prior instruction that UI primitives should remain entirely still. The section becomes a full-width visual specimen scene; it remains product evidence, not a second setup wizard.

### Composition

- Keep the `section` full-bleed from viewport edge to viewport edge. The decorative texture belongs to the section, not the max-width content container. Keep the heading, eligibility strip, bento and technical footer aligned to the shared page container.
- Remove the tall left-side ConfigurationRail from the composition. Replace it with a compact eligibility line directly below the heading: `Tailwind CSS v4 only` · `Optional at setup` · `Button + Card selected by default` · `06 supported primitives`.
- Use one asymmetrical four-column desktop grid with these explicit areas:

```css
grid-template-areas:
  "card card button input"
  "card card separator separator"
  "label skeleton skeleton skeleton";
```

- Card is the anchor specimen and spans two columns and two rows. Button and Input occupy compact top-right specimens. Separator spans the two cells below them. Label and the wide Skeleton specimen complete the final row. Preserve this hierarchy rather than equalizing all six tiles.
- At tablet widths, move to two columns: Card full width; Button + Input; Label + Separator; Skeleton full width. At mobile, stack all six in natural reading order with full-width specimens, comfortable preview height and no horizontal scrolling.
- Each tile is a specimen surface, not another nested dashboard card. Use the shared 4px radius, fine border, restrained elevation and theme-aware raised surface. Keep the visible primitive sample as the focal point; descriptions and source labels are secondary.

### Full-width photographic texture

- Use **one** selected Unsplash reference as the single full-bleed image across the section. The other four supplied URLs are alternatives only and must not be composed into a collage.
- Selected source: `https://images.unsplash.com/photo-1632494425431-e8b9bc198390?w=1600&auto=format&fit=crop&q=75&ixlib=rb-4.1.0`.
- Use one continuous crop with `cover` sizing and a deliberate centre position. Do not split the source into separate planes, duplicate it in multiple positions, or create a five-image collage.
- Treat the image as atmosphere only: 8.5% opacity in light theme and 6.5% in dark theme. Use grayscale with a restrained warm/brass tint in light theme; lower brightness and shift the monochrome detail toward muted pale brass in dark theme.
- Retain the local `public/brand/artwork/shadcn-bento-texture.svg` as a fine secondary drafting/registration overlay at 7.5% light / 5.5% dark opacity. It must not compete with the photo or read as another photo layer.
- Keep the image and SVG layer static, pointer-inert and `aria-hidden`, behind the centered content container. Do not animate the background or add parallax.
- Keep tile surfaces opaque and theme-aware so the image remains in the section negative space rather than bleeding through every preview or source label.
- Implement image treatment, responsive bento placement, tile surfaces, borders, spacing and specimen layout with Tailwind v4 utility classes directly in JSX. Do not add section-specific selectors to `globals.css` or create named CSS classes for the bento.
- On mobile, retain the same single image, adjust only its crop/position and reduce visual strength slightly.

### Six component motion studies

| Primitive | Preview behavior | Motion specification |
|---|---|---|
| Button | Primary and secondary variants remain visible together. | A single restrained press-and-release settle on the primary sample as its tile enters; its arrow/affordance may nudge on hover/focus. No simulated save, success or navigation result. |
| Card | Show the actual composed Card anatomy: header, title/body and footer. | Reveal the internal content layers in a short 60–80ms stagger. Keep the surface itself still; no fake network loading state. |
| Input | Show a labelled, read-only example field with a clear value/placeholder. | Briefly trace the focus-border preview once, then leave the field in a stable resting state. Do not auto-type or force keyboard focus. |
| Label | Show a semantic Label visibly associated with its matching control. | Reveal the label first, then its field/helper line after a short delay to make the association legible. Do not use a misleading floating-label interaction. |
| Separator | Show settings rows divided by horizontal rules. | Draw the active divider from its centre toward both ends once; surrounding rows remain static. |
| Skeleton | Show avatar, text and media placeholders. | A soft highlight travels across the skeleton surfaces for two sweeps while the specimen is in view, then stops. Under reduced motion it remains a static placeholder. |

- The bento reveal is one composed entrance with a 55–70ms tile stagger. The component-specific motion begins only after the section is in view; it must not create six simultaneous attention-grabbing loops.
- Use the existing Motion stack. Keep all preview content in normal DOM; do not render text or component shapes into canvas.
- Reduced motion shows the complete layout and final specimen states immediately. Disable all one-shot movement and skeleton shimmer. No content may wait for animation or hydration to become visible.

### Preserve generator accuracy

- Keep all six existing primitive IDs, descriptions, source paths and export names from `shadcn.data.js`.
- Keep the Tailwind CSS v4 eligibility and initial Button + Card selection explicit.
- Move shared configuration/dependency facts into a compact full-width technical footer beneath the bento: `components.json`, `src/lib/utils.ts / .js`, `src/components/ui/index.ts / .js`, shared `clsx` + `tailwind-merge`, plus conditional Button and Separator dependencies.
- Keep the explanation that Card, Input, Label and Skeleton add no component-specific runtime package.
- Do not turn the bento into a selectable inspector, a second interactive wizard or a false live generator. Previews are illustrative DOM specimens only.

### QA acceptance

- At 1440px, 1280px, 1024px, 768px, 390px and 360px the texture spans the viewport, but content remains aligned and readable.
- Desktop shows a clear 2×2 Card anchor and five supporting specimens with no equal-card repetition or awkward empty grid cells.
- Tablet becomes a clean two-column arrangement; mobile becomes one column without clipping, compressed previews or horizontal overflow.
- All six previews remain identifiable with motion disabled. Every animation is brief, purposeful and limited to its own specimen.
- Light/dark surface treatment is coherent; no purple, green, pink, neon, high-contrast grid or glass effect is introduced.
- The section remains still after its entrance except for the bounded two-pass Skeleton shimmer while visible.

## 30. What shapes the output — content-rich reading scene revision

**Status: implemented on `feature/abstract-brass-brand-identity`.** The current React component now follows this composition, and the section-specific capability styles have moved to Tailwind CSS v4 utilities in JSX. This revision supersedes the earlier conflicting layout directions in §§28–29 and the older capability-library notes. The source-of-truth rules and approved image meanings remain unchanged.

The section keeps three connected content layers:

1. **Decision path — Inputs → Resolve → Write.** Keep the existing three-stage idea, but make the editorial sequence more informative and easier to read. Each stage needs a strong number/label, a concise title, one explanatory paragraph and four useful detail rows. The stages remain a normal-flow three-column sequence on wide screens and stack in reading order on narrow screens. They do not receive a second sticky rail.
2. **Concrete consequences.** Strengthen the current four examples into a two-column choice-to-output ledger: Motion selected/omitted; JavaScript/TypeScript; React Hook Form + Zod conditional resolver; Tailwind CSS v4/Global CSS and shadcn eligibility. Keep the rows static, factual and grounded in the existing CLI snapshot.
3. **Capability architecture.** Keep the five source-backed categories and all 17 choices. The existing two-column reading scene remains: a transparent vertical chapter rail on the left and a shared right-side image layer behind the scrolling frosted chapter panels. Do not add a separate image column, duplicate photos inside every panel, overlapping sticky cards or a second configuration UI.

### Content requirements

- Preserve the five groups exactly: Build (5), State & data (3), Experience (3), Forms (2), and UI (4).
- Preserve every capability name, full detail, effect label and generated output from `src/sections/capabilities/capabilities.data.js`.
- Increase the readability of the option descriptions and output metadata. The existing 10px descriptions and 9px output values are too small for the main explanatory content; reserve tiny mono text for eyebrow labels and indices.
- Keep the real conditional relationships explicit: the Zod resolver requires both React Hook Form and Zod; shadcn/ui follows the Tailwind CSS v4 path; utilities remain conditional on their supported path; unselected optional integrations stay omitted.
- Avoid repeated marketing sentences between the main introduction, stage descriptions and category summaries. Every block should add a different piece of evidence.

### Visual and motion requirements

- Use a plain theme-aware page surface. The architecture trace and chapter image are the section's visual structure; no grid wallpaper, diagonal gradient, random geometric pattern or full-width stock image is needed.
- The right-side shared image stage must stay pinned behind the scrolling frosted panels and change to the active chapter's semantically matched image. Keep the five existing photo subjects and URLs.
- Increase the foreground glass opacity to approximately 92% in light mode and 95% in dark mode. Retain a fine border, restrained blur and 3–4px radius. Text and package paths must remain easy to read.
- Keep the left progress rail transparent. Five square markers retain their numbers; the active marker draws one clockwise rectangular brass border trace. The connector uses four separate segments and never passes through the marker faces.
- The active category is selected by a single central reading-zone observer in both scroll directions. Its state drives the progress rail, the right image and the image index together.
- Use a 580–650ms image opacity transition with a restrained 1.025-to-1 scale settle. Reveal headings, the stage sequence, cause/effect rows and chapter panels in bounded one-time groups. Do not animate copy opacity with scroll progress.
- No autoplay, timer, scroll snap, parallax, typewriter effect, fake build/install status or animated percentage.

### Responsive behavior

- Desktop: retain the two-column capability scene with a sticky left rail and a shared sticky image stage behind normal-flow chapter panels.
- Tablet: keep the vertical chapter rail and right reading scene; reduce dimensions and preserve readable labels and glass opacity. Release sticky elements when the viewport is too short.
- Mobile: keep a narrow vertical marker rail beside the normal-flow chapter panels; category names remain visible in the panel. Use a shorter shared image viewport and a stronger opaque foreground surface. Do not switch to a horizontal carousel.
- The three Inputs → Resolve → Write stages stack in order on mobile. No content is hidden behind sticky elements or placed inside nested scroll containers.

### Implementation boundary and acceptance

- Use Tailwind CSS v4 utilities in JSX for all section-specific styling. Remove the `.capability-library*` presentation rules from `src/app/globals.css`; keep only global tokens and genuinely shared base rules there.
- Use the existing `motion/react` dependency and reduced-motion preference. No new library or generated image asset is required.
- Under reduced motion, every line of content remains visible, the active marker uses a static state, and image/entrance transitions are removed.
- Verify both themes and 1440, 1280, 1199, 1024, 768, 390 and 360px widths, plus a short desktop viewport.
- Pass only when the section is more legible and information-rich without becoming a repeated card grid, all 17 records are intact, the active image follows the correct chapter, and no sticky layer causes clipping or horizontal overflow.

The detailed implementation and motion contract is in [scroll-motion-choreography.md](./scroll-motion-choreography.md) §4.8. The chapter photo sources and semantics remain listed in [asset-manifest.md](./asset-manifest.md).
