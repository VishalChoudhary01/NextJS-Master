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

This removes the duplicate configurator feeling while keeping the terminal, project examples, output mapping and supported UI story.### 0.5 Progress and icon motion are two coordinated states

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

Under reduced motion, preserve every label and stage, show the final static sequence, and suppress automatic icon/outline animation. Actual operation progress and success must always come from real operation state; these two diagrams remain explanatory.### 0.6 Required product story and section consolidation

The page must tell one coherent story and avoid repeating the same configuration interaction:

1. **The work before the work** — explain the manual cleanup that often precedes feature work.
2. **Two approaches** — compare a conventional starter workflow with choose-first generation.
3. **Behind the generator** — explain the three factual generation phases.
4. **Real configurations** — show Landing Page, Website and Dashboard as grounded output examples.
5. **What shapes the output** — combine the useful content from Conditional Generation and Capabilities. Explain how project type, language, styling and selected capabilities change dependencies, providers, configuration and files.
6. **UI primitives** — retain the shadcn/ui story and supported Button, Card, Input, Label, Separator and Skeleton primitives, including the Tailwind CSS v4 condition.
7. **Validated output and reliability** — combine the staging, install, integrity, build, conditional quality-gate and failure-recovery story in one section.

Also preserve the hero CLI replay, npm trust strip, real CLI video and chapter navigation, final CTA and footer. The separate **Conditional generation** form and separate **Capabilities** tab panel are retired as standalone sections; their verified explanation is consolidated into **What shapes the output**. The separate **Reliability** section is merged into **Validated output and reliability**. Keep one npm trust strip after the hero; do not add a second npm activity section later in the page.

Do not remove the generator's actual supported behavior. Re-present it as static cause/effect examples and output evidence rather than another configurator.### 0.7 npm identity and theme contrast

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

The workflow rail auto-plays once when it enters the viewport. Its connector fills to each phase; its active marker draws a brass border around the square once; the active icon animates automatically and also responds to hover/focus; completed numbers become checkmarks. It then stops at the completed state. The manual-setup trace remains scroll-linked, uses an active-step icon with hover/focus playback, and never presents a checkmark or false task completion.### 0.10 Phased implementation and terminal design gate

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

Use one shared `Button` primitive across the landing page instead of recreating CTA styles in individual sections.

- Supported visual variants for the landing page: **solid** and **outline**.
- Solid uses a genuinely theme-aware contrast pair: light theme uses deep antique brass (#765300) with warm paper text (#FFFDFA); dark theme and dark brand sections use pale brass (#EBC45D) with ink text (#14130F). Hover changes only to a tested nearby tone; it must not wash out the label.
- The chosen solid pairs are approximately 6.88:1 (light) and 11.14:1 (dark) before hover; the hover pairs are approximately 8.43:1 and 12.22:1. Keep these comfortably above WCAG AA for normal text.
- Outline uses the current foreground, a quiet theme-aware surface and a restrained brass-tinted border. Hover strengthens the border and adds a subtle accent wash.
- Support consistent small, medium and large sizes, leading/trailing icons, full-width layout where needed, disabled and loading states, and both link and native button semantics.
- Keep the established minimal radius (4px); do not use pill buttons.
- Hover behavior is a single short light sweep with a few small brass/paper particles, a 1px lift and a slight trailing-icon response. It is event-triggered, not a continuous pulse. Touch and reduced-motion environments must remain calm and fully usable.
- The same effect must be legible in light and dark themes, including when the button is rendered inside a dark section. Use tokens so local theme scopes work without per-section overrides.
- Use the shared primitive for primary and secondary actions in the header, hero, section CTAs and footer. Keep utility controls such as icon-only copy buttons separate.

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
- Store command text, output lines, output tone and timing in a dedicated command-data module.
- Animate the shell command character by character, then reveal output lines in sequence.
- Use `motion/react` already installed in the project; do not add another animation package.
- Keep previous command and output lines in a fixed-height, internally scrollable viewport. Follow the latest output only while the visitor remains at the bottom; manual scroll-up disables auto-follow until the visitor returns to the bottom.
- Keep a blinking cursor at the active prompt; use a single sequential async loop with cleaned-up timers so no command/output phases overlap or duplicate.
- Pause after the final command, clear the previous cycle, and restart smoothly.
- Reduced-motion users receive a static, readable full transcript with no autoplay or blinking cursor.
- Keep every terminal character, status, command and output in regular selectable DOM. Do not use canvas or WebGL for text. The window uses a 6px radius, deep near-black Ink fill, warm low-contrast separators and a layered soft shadow; avoid a pure #000 slab, bright gold outlines or glow.
- Keep the terminal window chrome minimal and authentic. No execute buttons, input fields, wizard navigation, option cards, form controls or progress panels.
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
- Keep a fixed-height internal viewport with controlled auto-scroll; manual scrolling pauses auto-follow until the visitor returns to the bottom. Reduced-motion visitors receive a static transcript.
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

### 4.6 Conditional generation demonstration

**Purpose:** Make the defining product behavior understandable.

Use an interactive example such as **Motion = Yes / No**:

- Yes path: selected dependency is included; the relevant integration is generated; any required provider/configuration is added; the resulting usage is checked.
- No path: dependency is not added; no unnecessary integration/provider is generated; no unused import is left behind.

The visitor must be able to switch the choice and see the consequences update. Desktop can show both paths together with a clear selected state. Tablet/mobile should show the selected branch with a compact action to inspect the other branch.

Do not use an interactive control that only changes its colour while leaving the output unchanged. The demonstrated consequences must match the generator implementation.

### 4.7 Capabilities and architecture

Use a category-based view with a deliberate information hierarchy. Categories currently represented by the landing data are:

- **Build:** JavaScript, TypeScript, Tailwind CSS v4, Global CSS.
- **State:** Redux Toolkit, Zustand, TanStack React Query.
- **Experience:** Motion, Lenis, Theme.
- **Forms:** React Hook Form, Zod.
- **UI:** shadcn/ui, React Icons, Lucide React.

Show what a capability is for and what it changes in the generated project. Do not display an unsupported feature as if it is currently selectable.

**Desktop:** category navigation, selected category content and a useful output/dependency explanation can sit side by side.

**Mobile:** category navigation may scroll horizontally; the content panel remains full readable width. Tabs/chips themselves remain intrinsic-width rather than stretching to fill the row.

### 4.8 Project templates

Show the three supported project shapes:

- **Landing Page:** single-page marketing site and selectable landing sections.
- **Website:** multi-page public site and selectable pages.
- **Dashboard:** application shell and selectable domain features.

Use real examples from the existing project-example data as the visual baseline, then verify them against the current generator before implementation. File trees must be conditional examples, not a promise that every project gets every folder.

Template interactions should make the selected project type and relevant sections/pages/features clear. Keep labels and metadata compact and readable.

### 4.9 shadcn/ui

Keep shadcn as a conditional part of the capabilities story, not a mandatory part of every generated project.

- shadcn is offered only on the Tailwind CSS v4 path.
- The Global CSS path must not suggest shadcn is supported.
- Show the supported primitive choices from the wizard: Button, Card, Input, Label, Separator and Skeleton.
- The selected primitives and corresponding dependency/configuration output must be driven by the current generator schema.
- Explain that the package can generate JavaScript or TypeScript according to the visitor's language choice.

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

### 4.11 Validation and reliability

Explain validation accurately and connect it to user trust.

The audited generator source is `VishalChoudhary01/NextJS-Master-Setup`, package `0.4.2`, commit `57365529bf3887129d814f1a00d63b37e27e2ea8`. The detailed landing-page claims below are tied to `src/cli/main.js`, `src/generator/staging.js`, `src/generator/package-json.js`, `src/generator/install.js`, `src/validation/integrity.js`, `src/validation/pipeline.js` and `src/core/process.js`.

The inspected execution order is:

1. Collect the configuration, run preflight checks, and reject a destination that already exists.
2. Create a temporary staging root under the operating system's temp directory.
3. Scaffold the Next.js application in staging with the selected language, package manager, styling and React Compiler options.
4. Remove managed packages/configuration that do not apply; resolve selected package versions and prepare the package manifest.
5. Write the selected architecture and integrations into staging.
6. Run one install pass with the selected package manager, then verify that every selected dependency and dev dependency is present.
7. Run generated-project integrity checks: imported packages must be declared; local `@/` imports must resolve; required selected files must exist; selected disabled-path checks must remain absent; and language, styling, shadcn and React Compiler configuration must match the choices.
8. Run the generated Next.js production build for every project.
9. Run `tsc --noEmit` only for TypeScript projects.
10. Run ESLint only when ESLint was selected. When Biome was selected, apply its fix pass and then run the generated lint script. With code quality set to None, neither linter is run.
11. Promote the project from staging to the requested destination only after every applicable validation step succeeds.

Do not imply that TypeScript, ESLint and Biome all run together. The production build is the always-on validation gate; type checking and code-quality commands depend on the user's configuration. The integrity check does not claim to be a full application test suite.

### Failure and promotion behavior

- Before validation succeeds, generation/install/integrity/build/typecheck/lint failure triggers best-effort cleanup of the staging root. The requested project destination is not populated with unvalidated output.
- On SIGINT or SIGTERM, the CLI attempts to stop its active child process and best-effort removes its staging directory before exiting.
- If validation has succeeded but the final move fails, the CLI deliberately preserves the fully generated and validated staging project. It reports the staging path and prints a manual move command instead of deleting the valid project.
- The final move retries transient filesystem failures; cross-device moves use a copy-then-remove fallback. Staging cleanup after a successful promotion is best-effort.

Present these as the generator's implementation behavior, not as live state. Never show all gates as passed, show a percentage, or claim a run was successful unless the displayed result came from a real execution. Keep the technical pipeline distinct from the compact three-phase product-level workflow.

### 4.12 npm activity

Retain the existing npm activity section and its live data behavior. It may sit after the CLI proof/validation content so it supports the credibility story without interrupting the main product explanation.

- Keep live data fetched from the existing source.
- Provide loading, available and unavailable states.
- Avoid fabricated history, release activity or download numbers.
- Preserve server/client boundaries and avoid duplicate polling where the existing data is already available.

### 4.13 Final CTA

Use a focused closing section on Carbon with restrained pale-brass accents.

**Headline:** Make the setup yours.

**Copy:** Remind visitors that they can choose the stack and structure they need, then generate and validate the matching foundation.

Include:
- A primary action.
- The canonical copyable npm command.
- A link to the npm package.

Do not add a large illustration or another complex interaction at the end of the page.

### 4.14 Footer

Keep the footer useful and compact. Organize links into product, resources and community groups, retain the MIT/license information and the existing relevant repository/npm links. Avoid an unnecessary email form or oversized brand artwork.

---

## 5. Terminal experience: Watch, Explore and Create

The terminal/configuration preview is a key product surface. Keep three experiences distinct.

### Watch — real recording

Use the existing `CliVideo` player and real chapter timestamps. It is a video, not a browser-executed shell.

### Interactive terminal — Explore the CLI flow

This is the **hero terminal itself**, not a separate section or form. It is a browser-side demonstration of the CLI's actual wizard flow.

- Use terminal-native prompts, choices, selected-line markers, typed command/output and a persistent answer history.
- Let the command and output reveal in a paced sequence; the visitor must be able to pause, make a choice, continue, revisit where practical and replay/reset.
- After a selection, write the answer into the same terminal transcript and advance to the next applicable prompt.
- Conditional questions must follow the current generator logic. No repeated web-form cards or second wizard lower down the page.
- The terminal's generated-architecture summary must be grounded in the same schema and clearly labelled as expected output/preview.
- Never report a package install, real file write, validation result or build success unless it came from a real execution.

### Create — run locally

Show the real npm command and a copy action. The visitor runs it in their own terminal. A website cannot start an arbitrary npm installation on the visitor's computer.

### Verified wizard flow to represent

The inspected wizard currently groups choices as follows. Reconfirm these against the generator's current source before coding the preview.

| Group | Current choices |
|---|---|
| Project name | Project name text input (unless supplied as a command argument) |
| Project type | Landing Page, Website, Dashboard |
| Language | TypeScript, JavaScript |
| Package manager | npm, pnpm, Yarn, Bun |
| Styling | Tailwind CSS v4, Global CSS |
| Code quality | ESLint, Biome, None |
| Core capabilities | React Compiler, Motion, Lenis, Theme |
| State and data | Redux Toolkit, Zustand, TanStack React Query |
| Forms | React Hook Form, Zod |
| UI utilities | React Icons, Lucide Icons |
| Conditional utilities | clsx and tailwind-merge on applicable Tailwind paths when shadcn is not selected |
| Conditional UI | shadcn/ui only on Tailwind CSS v4; then Button, Card, Input, Label, Separator, Skeleton |
| Application structure | Optional Navbar and template-specific selections |

Template-specific choices:

- Landing Page: Hero, Features, Testimonials, Pricing, FAQ, CTA.
- Website: About, Contact, Projects, Blog.
- Dashboard: Overview, Users, Settings, Products, Orders.

The default choices are not a restriction on what the visitor may select. If the preview shows defaults, it must make them editable and must use the current wizard's values.

### Preview data architecture

Keep the interactive preview data-driven and versioned. A suitable structure is:

- Wizard schema: question groups, option IDs, labels, defaults and conditional visibility.
- Capability manifest: selected choice → dependencies, files and integrations.
- Template manifest: project type → available sections, pages or features.
- Demo metadata: package version, generator source commit and refresh date.

The generator repo remains the authority. Treat the local preview data as a versioned snapshot for the landing page, with an explicit update step when the CLI changes. Do not maintain two independent sources of truth without a version/pinning note.

### Terminal interaction behavior

Where relevant, provide:
- Clear current question and selected answer.
- Previous/next prompt or step navigation for the preview.
- Reset/replay for a recorded sequence.
- Readable terminal output and horizontal command scrolling where necessary.
- Copy command with a visible copied state.
- Scroll-follow only when it does not fight manual scrolling.

Never invent package-registry responses, exact dependency counts, generated files, build success or validation success. If a UI sequence is illustrative, label it as a preview or simulation and do not style it as an actual completed CLI run.

---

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

Implement the page in this order:

1. Header / navigation
2. Hero: explanatory copy plus the continuous interactive CLI terminal.
3. npm trust/activity strip.
4. The work before the work: typical starter cleanup to do before feature work.
5. Two approaches: conventional starter cleanup versus choose-first generation.
6. Workflow explainer: define the project, generate in staging, validate and promote.
7. Real configurations: Landing Page, Website and Dashboard examples.
8. Interactive CLI configuration and generated output.
9. Capabilities / what shapes the output (informational; no duplicate configuration controls).
10. UI primitives: conditional shadcn/ui path and supported components.
11. Real CLI video proof.
12. Validated output and reliability.
13. Final CTA.
14. Footer

The route keeps the concise manual-setup problem and two-approach comparison near the top, followed by the factual workflow explainer and the interactive CLI preview. The workflow explanation must not duplicate the terminal's controls or imply that its own scroll animation performs generation. Keep the hero terminal as the primary interactive configuration surface.

The npm activity remains close to the hero as a low-height trust strip; it must not become a large dashboard-like statistics section. The real CLI video belongs after the product choices and architecture have been explained. Validation and reliability follow the real video so their claims have context.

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

- Render it as the CTA's L1 decorative background layer, right-aligned and vertically centered (Y = 50%), at `width: min(58%, 700px)` on desktop.
- Keep the existing contain crop, low-opacity brass treatment (about 0.12 desktop / 0.07 mobile) and a left-to-right mask that protects the heading and command.
- Keep all CTA text and the command at L3 above the artwork. The artwork is pointer-inert and aria-hidden.
- Apply the final CTA's own decorative image parallax here: as the CTA crosses the viewport, map section scroll progress from 0 → 1 to Y = +28px → -28px on desktop (Y = +14px → -14px on mobile). No scale, rotation, cursor response or looping motion. Reduced motion fixes Y at 0.

### Asset ownership and section placement

| Section | Exact asset | Placement and purpose | Scroll treatment |
|---|---|---|---|
| Hero | None | Typography, controls and the opaque terminal are the visual proof. | No image and no parallax. |
| npm activity | None | Brand wordmark is a real icon/brand mark, not a background image. | No parallax. |
| The work before the work | `public/brand/artwork/setup-paper-layers.svg` + `public/brand/artwork/setup-planes.svg` (project-owned vector image layers) | A visible editorial layered-paper image composition and fine drafting geometry sit as a masked background behind the right side of the four-step sequence; neither obscures copy or connector. | The artwork drifts vertically by a restrained ±24px with section scroll; the connector trace remains independently tied to the list's scroll progress. |
| Comparison | None | Semantic comparison with a quiet divider and row rules; no stock-photo panel. | Reveal once on entry; no parallax. |
| Behind the generator | `public/brand/artwork/workflow-layers.svg` (project-owned vector pattern) | Abstract stacked architecture planes sit behind the right side of the three-phase explainer. | Scroll-linked vertical parallax ±32px; a separately triggered, one-time illustrative progress sequence. |
| Configuration / capabilities / project examples / shadcn | None | Real terminal output, dependency/file-tree views and component examples. Do not use generic laptop, code-editor or dashboard stock imagery. | No parallax. |
| CLI proof | `/video/nextjs-master-setup.mp4`; poster `/images/webp/thumbnail/nextjs-master-setup - Trim - frame at 0m1s.webp` (declared in `src/data/media.js`). | The video and its poster are the actual product evidence inside the video player, not a decorative section background. | No parallax; retain poster-first loading and native video controls. |
| Validation / reliability | None | Use actual DOM/SVG process diagrams and concise proof copy. | No parallax. |
| Final CTA | `public/brand/artwork/hero-framework.svg` (640 × 600) | Single decorative image; right side, Y center at 50%, contain, max 700px wide, behind the CTA content with the existing contrast mask. | Y = +28px → 0 → -28px across CTA scroll progress; mobile ±14px; reduced motion = 0. |
| Footer | None | Continuous Carbon/Ink surface and separator; do not repeat the CTA artwork. | No parallax. |

Use imagery only when it explains or strengthens a specific part of the product story. Prefer a section-specific, self-hosted image or a project-owned vector pattern over generic developer/laptop stock photography. Keep source page, creator, license, retrieval date and any required attribution in `docs/design/asset-manifest.md` before shipping a third-party image. Never hotlink a stock image in production.

Do not reintroduce the generic hero dot grid or the subtle full-section grids used by the conditional-generation and validation sections. Prefer whitespace, purposeful architectural linework and actual diagrams over decorative wallpaper.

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
- Terminal: fade and move upward by a small distance; reveal prompt rows with a restrained stagger.
- Use one viewport-triggered entry. Do not replay the entire hero entrance every time a visitor scrolls away and back.
- Keep the total hero entrance restrained; avoid a long cinematic wait before the visitor can use the command or CTA.

The hero's terminal teaser should show a short, meaningful slice of the wizard. It is not the complete configuration experience. Provide a clear action that takes the visitor to the full interactive wizard section.

### Hero interactions

- Primary CTA scrolls to the command/get-started anchor.
- Secondary CTA scrolls to the real CLI video section.
- Copy action copies the canonical command and changes the icon/label to a visible copied state.
- A selected project type in the preview updates the preview state and the corresponding assembled modules.
- No interaction should imply that a real project has been created in the browser.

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

## 17. Terminal and wizard: complete behavior specification

This is the key interactive product demonstration. It must look like a terminal-led wizard while remaining a browser-based, accessible preview.

### Three modes must remain distinct

**Explore / Preview**
- A real React interface driven by a versioned snapshot of the CLI wizard.
- Visitors can select answers, move backwards and forwards, and see the dependency and file output respond to each choice.
- The preview advances only when the visitor confirms a step; it has no autoplay or pause state.
- It is not a shell and it does not execute npm or create files on the visitor's computer.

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

The landing-page preview starts with a sample project-name argument, `my-project`, which visitors can edit. That value is shown in the command and passed positionally, so it is not a second CLI prompt. When no name is supplied to the actual CLI, its project-name prompt appears as described above.

The wizard also supports non-interactive --yes and language flags --js / --ts. The preview does not need to advertise CLI flags as wizard questions, but it must not contradict their behavior.

These are generator-specific facts, not permanent design copy. The generator source and versioned demo snapshot must be checked again at implementation time.

### Terminal panel layout

**Desktop**
- Use a two-panel layout inside the interactive wizard section.
- Left panel: terminal transcript and current prompt, around 55–60% of the content width.
- Right panel: live consequence preview, around 40–45%, showing selected dependencies and a conditional file tree.
- Above the two panels: a compact five-group rail for Project, Foundation, State & Data, UI and Structure. Generation/validation is a separate post-choice phase.
- Keep the whole section within the shared content width; do not create a full-viewport command-line wall.

**Mobile**
- Stack terminal first, output preview second.
- Keep prompt options and answer controls full-width only where required for touch interaction; small status labels remain content-sized.
- Long commands and long file paths scroll within their own code region rather than causing page-level overflow.
- Keep the five step groups visible in a compact responsive row; do not force a wide, horizontally scrolling rail on small screens. The active group and completed groups remain distinguishable.

### Terminal visual hierarchy

1. Small window title/terminal label.
2. Command line, with a visible prompt marker.
3. Current question in stronger text.
4. Options as plain terminal-like rows; selected answer receives a restrained left marker and accent text/background.
5. The confirmed answer appears as a concise transcript line.
6. The next question replaces/enters below it; preserve enough previous context to make the flow feel continuous.
7. The summary state lists the selected configuration and then hands off to the output preview.

Use IBM Plex Mono for commands, questions, options, paths and technical output. Explanatory headings outside the terminal use Instrument Sans. Keep terminal line height comfortable and text contrast high in both themes.

### Step-by-step interaction and motion

The preview is data-driven, not a fixed sequence of hand-authored terminal fragments. Each question uses a stable field ID, input kind, options, default, group and conditional visibility from the versioned schema.

- The preview opens directly on the project-name argument field and first CLI choice; no separate start screen is needed.
- Changing a selection updates the derived package and file preview immediately.
- Confirm validates the project name when applicable, records completion for the current group and advances to the next visible field.
- Previous and the progress rail allow visitors to revisit the current or earlier groups. Editing an earlier answer clears later completion markers so the rail never claims stale progress.
- Conditional fields are removed from the step sequence when their parent choice no longer applies.
- Completion keeps the final output visible and explains that the command must be run locally. Reset restores the sample configuration.
- There is no autoplay, playback cursor or paused state in this manual configuration experience. The separate CLI recording remains the real execution proof.

Motion choreography:
- The current field enters with a short opacity and vertical transition keyed by its stable field ID.
- Runtime packages, development tools and representative file paths use restrained layout/opacity transitions as selections add or remove output.
- The active progress marker uses a quiet border pulse; disable that CSS animation and all transition movement under reduced motion.
- Preserve the command and confirmed-answer context when the current field changes. Do not remount the entire terminal or move keyboard focus unexpectedly.

### Real progress behavior

The step rail represents completed wizard groups, not a fabricated percentage:
- A group becomes active when its first visible question is reached.
- It becomes complete only when every currently applicable question in that group has an answer.
- Conditional questions that do not apply are skipped; they must not block completion.
- The connector line fills only as the next group becomes active/completed.
- A completed numbered panel transitions to a check mark without changing its dimensions.
- Future groups remain neutral. The five group markers fit within the shared content width at mobile sizes without page-level horizontal overflow.
- The generation and validation status appears only in the separate real-run recording or as a clearly labelled illustrative post-wizard preview.

### Output panel behavior

The right-side output must be derived from the selected choices and the generator's source behavior:
- Runtime dependencies and development tools are shown as separate groups with counts derived from the selected configuration.
- File paths come from the architecture/template generation logic and the sample tree shows representative paths only.
- Conditional questions must affect the output: for example, shadcn appears only on the Tailwind path; selecting shadcn hides the separate clsx/tailwind-merge questions because shadcn owns those dependencies.
- TypeScript versus JavaScript changes file extensions in the preview.
- Landing Page, Website and Dashboard show their own selected sections/pages/features.
- Selecting no capability must remove its dependency and integration from the preview.
- Do not invent dependency counts, package versions, installation output or successful build states.
- Label the right panel as a generated-structure preview until it is tied to a captured real run.

### Data-source contract

Keep a versioned landing-site snapshot under src/data/cli-preview/, with:
- wizard-schema.js: the prompt order, option IDs, defaults, conditions and generator snapshot metadata.
- derive-output.js: selected configuration to runtime packages, development tools, generated file paths and local command mapping.

The generator repository remains authoritative. The landing site's snapshot must name the generator version/source commit it represents. Update it whenever the CLI wizard, manifest or architecture changes. Do not import arbitrary files across repositories at runtime and do not quietly let the website's preview drift away from the actual CLI.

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
| 09. UI primitives | Retain shadcn eligibility and the six supported primitives: Button, Card, Input, Label, Separator and Skeleton. Present them as a designer's specimen sheet with a clear explanation of Tailwind CSS v4 eligibility and generated source/dependency rules. | No stock image. The actual DOM specimens are the visual artifact. Avoid a giant inspector shell, repeated tabs or a live form. | One-time reveal of the specimen composition. No tab switching, fake Save interaction or configurable controls. Subtle icon hover only where it improves a visible action; static under reduced motion. | Desktop: editorial copy on one side and a deliberately arranged specimen composition on the other. Tablet: copy above specimens in a two-column layout. Mobile: readable specimen rows with consistent gaps; no miniature controls or horizontal scrolling. |
| 10. Real CLI recording | The real Watch experience: one 16:9 video, native controls and source-backed chapter navigation. | The existing MP4 and poster are the only media. No additional stock image, mock terminal overlay, decorative frame or parallax. | No autoplay. Poster-first, `preload="none"`; chapter seeks and active chapter follow real video time. No completion checkmarks or progress rail. | Desktop: large player with chapter rail beside it. Tablet/mobile: player first, compact chapter navigation below. Maintain full 16:9 content and generous tap targets. |
| 11. Validated output and reliability | Merge the validation pipeline and failure/recovery explanation into one section. Main area explains staging, selected package install + verification, integrity checks, production build and conditional quality gates. Adjacent area explains cleanup, cancellation and preserving validated staging after a failed final move. | No stock image. Use a clean, purpose-built process diagram and open editorial rows. Do not use a dashboard/card grid. | Reveal the factual pipeline once. Never animate nodes to fake success, show a percentage, or present a live build result. No active check animation. | Desktop: pipeline left/center and failure handling in a narrower side column. Tablet: pipeline first, failure handling beneath. Mobile: vertical process order with clear spacing; the quality-gate conditions remain readable and are not hidden in hover. |
| 12. Final CTA | Focused closing action: headline, supporting copy, canonical install command, copy feedback, npm link and grounded stats. Keep this as one clear action rather than another terminal. | Keep `hero-framework.svg` as the CTA-only brand artwork; low-opacity right-side crop and contrast mask. No extra image download. | One-time content reveal. Vertical image parallax +28px → 0 → -28px desktop, ±14px mobile. Copy feedback is announced. Reduced motion fixes art at 0. | Desktop: copy/command left with open image area right. Tablet: reduce artwork and keep command readable. Mobile: image becomes a low-opacity crop behind open space, never beneath the command text. |
| 13. Footer | Continue the CTA's Carbon/Ink surface. Brand column plus Product, Resources and Community link groups, then license/copyright/back-to-top. | No image, no repeated CTA artwork, no grid wallpaper. One thin divider only. | Quiet link/focus states and back-to-top behavior. No scroll parallax. | Desktop: brand plus three link columns. Tablet: brand first, links in two columns. Mobile: brand first, two-column links, then metadata and back-to-top. |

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
- Use images only in the four explicitly mapped story sections. Hero, npm strip, workflow, real configurations, UI primitives, CLI proof, validation/reliability and footer rely on typography, real product output, diagrams or the video rather than extra stock imagery.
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

- Keep the CTA and footer on one continuous Carbon/Ink surface; the footer starts immediately below the CTA with one thin rule.
- The final CTA command is the canonical `npx nextjs-master-setup@latest` command. Keep the command visible/selectable and independently copyable with an accessible status message.
- Keep the npm action pointed at the real `https://www.npmjs.com/package/nextjs-master-setup` package page. Display only the version and last-seven-days download value passed from the existing server-side npm data layer; omit a value when unavailable.
- Use the existing `hero-framework.svg` only in the CTA. Desktop artwork is right-aligned and no wider than 700px at roughly 0.12 opacity; mobile uses the same asset at roughly 0.07 opacity. The left-to-right contrast mask protects the CTA copy and the artwork is pointer-inert and aria-hidden.
- CTA artwork parallax is vertical only: +28px at progress 0, 0px at 0.5, and -28px at 1 on desktop; mobile uses ±14px. Reduced motion fixes translation to 0. Do not animate scale, rotation or cursor response.
- The footer uses the existing `footer-data.js` destinations. Do not add guessed documentation, social or community URLs. External links open safely in a new tab; in-page links must point to real section IDs.
- Desktop uses a brand column plus three link groups. Tablet uses two link columns; mobile keeps the brand first and lets the link groups wrap to two columns.
- Keep copyright, MIT license and a compact back-to-top control in the bottom row. The back-to-top control uses automatic scrolling when reduced motion is requested.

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
- The CTA artwork keeps its existing section-scroll translation: desktop +28px at progress 0, 0px at 0.5, and -28px at 1; mobile uses ±14px. Keep scale and rotation fixed. The hero has no decorative layer; do not move its headline, body copy, actions, workflow rail or terminal.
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

## 20. Theme first paint and whole-page transition contract — revision required

The current theme switch has a visible flicker/transition defect and is **not signed off**. The present implementation manually changes the root `light`/`dark` classes and then calls `setTheme`, while a broad `.theme-transitioning` selector transitions many nested `span` and `svg` elements. This duplicates theme ownership and makes the transition unnecessarily broad.

### Single source of truth and first paint

- Keep `next-themes` as the only owner of the root theme class, persistence, system preference and cross-tab synchronization.
- Keep `ThemeProvider` with `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `enableColorScheme` and `storageKey="theme"`.
- Let the provider's early script apply saved/system preference before first paint. Do not run a second bootstrap path, manually remove both theme classes or directly set the root `colorScheme` inside the toggle handler.
- The theme toggle must render a stable, visible control before hydration. Do not replace it with an empty disabled button while waiting for `mounted`. Use a theme-neutral glyph/label during hydration, then expose the resolved state without a blank-to-icon flash.
- The theme button calls `setTheme` only. It must not manually switch root classes and then ask next-themes to do the same operation.

### Smooth transition across the complete landing page

- Use the theme tokens already defined in `:root` and `.dark`; sections and shared components must use those tokens rather than hard-coded theme-dependent text/surface values, except for deliberately fixed Carbon/Ink media/CTA sections.
- Apply a consistent short transition to theme-bound properties: background color, text color, border color, outline, icon/currentColor, fill/stroke and shadow. Target section roots and explicit theme surfaces, not every nested `span` and `svg` indiscriminately.
- Use one motion curve and one duration family (about 240–280ms). Do not fade the whole page, animate layout/transform, crossfade duplicate page trees or transition terminal typing/video contents.
- Keep the hero terminal and video surface intentionally near-black in both themes. Keep CTA/footer continuous Carbon/Ink as a fixed brand surface; switching the rest of the page must not cause those sections to flash.
- Use `color-scheme` tokens so native controls, browser scrollbars and selection remain consistent with the active theme.
- Remove the current broad `html.theme-transitioning main :is(... span, svg)` transition rule. Prefer explicit theme surface/content selectors or a shared `data-theme-transition` marker. Avoid a body-background `transitionend` listener as the sole completion condition for the entire page.

### Motion, reduced motion and verification

- Theme glyph change must be a separate small crossfade, not a reason to delay or blank the button.
- With `prefers-reduced-motion: reduce`, switch the palette immediately and suppress the glyph's decorative movement.
- Verify saved Light, Dark and System preferences on a hard reload and a new tab. Check for a flash before hydration, rapid repeated toggles, cross-tab changes, light→dark and dark→light, native input/select colors, image overlays, terminal contrast and fixed dark sections.
- Theme transition is complete only when the whole page changes coherently with no white/black flash, no nested icon flicker and no hydration-dependent blank control.

### Current implementation findings to fix later

1. `ThemeToggle` currently mutates `document.documentElement.classList` and `style.colorScheme` before calling `setTheme`; remove that duplicate ownership.
2. Its unmounted branch returns an empty disabled button; replace it with a stable neutral control to avoid a visible icon/control pop-in.
3. The global transition selector currently includes all headings, paragraphs, anchors, buttons, labels, spans and SVGs, plus substring selectors for token classes. Narrow this to theme-dependent surfaces and semantic content.
4. The current body `transitionend` listener and 380ms fallback are coupled to one specific property. Remove the broad transition lifecycle once the token transition is centralized.

Do not mark the theme system as complete until this whole-page verification passes.## 21. Footer composition in detail

The CTA and footer form one closing block, not two unrelated end-of-page cards.

**Desktop**
- CTA sits in the same max-width container as the rest of the page.
- The footer begins beneath it on the same Carbon background.
- A thin border separates the CTA content region from footer navigation.
- Footer top row uses a four-column grid: brand/one-line product description gets the wider first column; Product, Resources and Community each get a narrower link column.
- Footer columns align at their top edge. The brand mark is not oversized.
- Footer bottom row contains copyright, MIT license, relevant package/version or repository links, and a back-to-top control.

**Tablet**
- Brand can span the first row; link groups use a 2-column grid below or beside it depending on available width.
- Keep link columns aligned and avoid a single extremely wide row of links.

**Mobile**
- Brand block first.
- Product and Resources may sit in one row, Community below if needed; do not force tiny columns.
- Bottom metadata wraps naturally. Back-to-top remains a small labelled/icon control.
- No newsletter form, unrelated social feed, giant logo or large decorative gap.

Use the existing footer data module as the source for actual link URLs and labels. Do not invent documentation or social URLs.

## 22. Responsive and interaction verification for this detailed design

In addition to the earlier viewport checklist, explicitly inspect:

- Hero copy/terminal balance at 1440px, 1280px and 1024px.
- The exact point where the two-column hero collapses.
- Terminal question/options at 360px width without clipped labels.
- Progress rail connector alignment in desktop horizontal and mobile vertical modes.
- File-tree path overflow within the output panel.
- The capability tab row without page-level horizontal overflow.
- Video 16:9 ratio and chapter tap targets.
- CTA-to-footer continuity on narrow devices.
- Theme toggle with keyboard, touch and reduced motion.
- Hero entrance timing, mobile reflow and reduced-motion static transcript.
- Wizard back/next, conditional prompt skip, reset, pause/resume and completion.
- Focus retention when a wizard prompt changes; focus must not be lost or moved unexpectedly.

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

Do not begin a section implementation until its image source, desktop layout, mobile crop, layer order, active/hover icon behavior and reduced-motion behavior are defined in this document.## 24. Design sign-off checklist

- [ ] The 13-section product story is implemented in the order defined in §18.
- [ ] The hero contains the only terminal replay; no standalone configuration wizard remains below it.
- [ ] Each section has a distinct layout, alignment and visual purpose; repeated card grids, forms and selectors have been removed.
- [ ] The work-before-work photo is locally hosted and replaces the rough setup SVG artwork.
- [ ] Two approaches uses the selected manual-workspace and geometric-facade image layers with readable overlays.
- [ ] What shapes the output uses the locally hosted architectural-model photo and one cause/effect architecture map.
- [ ] Only the four explicitly mapped sections use downloaded photo backgrounds; all other sections use product evidence, diagrams, typography or video.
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
## 24. Design sign-off checklist

- [ ] The intended page order in section 13 is implemented.
- [ ] Every section has a clear purpose and a deliberate layout.
- [ ] The hero stays free of artwork; only the final CTA may use the abstract brand background treatment.
- [ ] The footer follows directly after the CTA on the same dark surface.
- [ ] Hero copy and terminal have distinct, uncluttered visual space.
- [ ] Motion animates the hero copy once and brings the terminal in separately.
- [ ] The hero remains complete without artwork, a canvas or a blocking loader.
- [ ] The terminal wizard follows the actual CLI prompt order and conditional branches.
- [ ] The dependency and file preview reacts to actual wizard state.
- [ ] The terminal preview is clearly distinguished from a real CLI run.
- [ ] The Problem-section brass trace follows viewport scroll only and is never presented as task completion; genuine operation progress is tied to real state.
- [ ] The loader never blocks the page or hides useful content.
- [ ] Theme changes are smooth, scoped and reduced-motion aware.
- [ ] All icons are mapped to a real interface purpose and come from existing icon packages.
- [ ] Light/dark contrast, mobile wrapping, keyboard focus and no-overflow behavior pass.
- [ ] Existing npm stats, video, metadata, SEO, PWA and service-worker features are preserved.
- [ ] The landing-page section and its design specification are updated together; the CLI generator behavior remains untouched.
