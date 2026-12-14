# NextJS Master — Landing Page Design Specification

**Status:** Implementation in progress — phased, section-by-section build starting with the header  
**Repository:** `VishalChoudhary01/NextJS-Master`  
**Branch:** `feature/abstract-brass-brand-identity`  
**Document:** `docs/design/design.md`  
**Product:** NextJS Master  
**CLI package:** `nextjs-master-setup`

This document is the source of truth for the landing-page redesign and its implementation. It extends the visual direction in [brand-identity.md](./brand-identity.md). The Figma exploration is not a dependency for implementation; build from this specification and refine the result in the running application.

---

## 0. Revision authority — 15 December 2026

**This section supersedes any conflicting hero, container, terminal, wizard, workflow, stepper, or interactive-preview direction later in this document.** The product owner has approved this direction for phased implementation. Implement one component or section at a time, verify it, then move to the next.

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
- Revisit the headline and supporting copy. The current headline is not approved as final copy; write copy that explains a configurable generator and the value of conditional output without relying on a generic slogan.

### 0.3 Three.js, WebGL, Motion and iconography

Three.js/WebGL is part of the intended hero/terminal design, not merely an optional decorative background. Prototype a purposeful 3D treatment that reinforces the terminal sequence: selected modules can assemble, activate or resolve as the visitor moves through the actual CLI prompts. The terminal remains the dominant interface and the 3D scene supports it; never let an abstract sculpture obscure the command, options or output.

Use Motion for prompt sequencing, selection feedback, terminal output reveal, module assembly and transitions. Avoid constant idle rotation, excessive bloom, fake loading indicators and animation that delays interaction. The scene must pause when off-screen or idle, respect `prefers-reduced-motion`, load progressively and have a useful static SVG/CSS fallback on devices where WebGL is unavailable or disabled. Measure bundle and rendering cost.

Use **AnimateIcons from animateicons.in** for purposeful icon interactions. Confirm the current package/API and available icons before implementation. Use it selectively for meaningful actions and states (for example copy/success, play/pause, theme, external link or selection feedback). Do not animate every icon and do not substitute generic Lucide icons where a suitable AnimateIcons interaction is specifically intended.

### 0.4 One interactive configuration surface — inside the terminal

The visitor's configuration choices belong in the hero terminal. There must not be a second, separate wizard or a repeated group of option cards lower on the page.

- The hero terminal owns the interactive choices and the continuous prompt/answer/output sequence.
- Remove the separate **Explore / Interactive configuration** form-style section as a second selection surface. Its useful content should be folded into the terminal flow or presented as non-interactive explanation elsewhere.
- **What shapes the output** is an explanatory section, not another competing configurator. Explain how project type, styling, language and selected capabilities affect the generated structure. Use stable diagrams/examples or a concise before/after output comparison; do not create a second set of controls that duplicates terminal choices.
- If any explanatory section has a selected/expanded detail state, keep its layout geometry stable. Reserve the content area or transition within a fixed/min-height region so text changes do not shift following content. Do not use large fixed heights that create empty space; use a stable grid and content-aware reserved region.
- Do not repeat the same project-type, styling and capability controls across the hero, capabilities, and output-explanation sections. One place owns configuration: the terminal.

### 0.5 No decorative progress steppers

Do not use progress rails, connected numbered cards or number-to-check steppers as a recurring section pattern.

A progress indicator is allowed only when it communicates real progress in a genuine multi-step operation. It must not be added to workflow, capability, template or validation sections merely to make the page appear interactive. The terminal sequence can communicate progression through its shell prompt, completed command history and current question; it does not need an unrelated stepper placed beside it.

Use simple editorial grouping, meaningful hierarchy and actual product evidence instead of repeating numbered process UI.

### 0.6 Required product story and sections

The redesign must preserve and clearly present these named product sections. They were underrepresented or lost in the previous implementation and are required:

1. **Two approaches** — the conventional starter-project approach compared with NextJS Master's choose-first, condition-driven generation approach. Preserve the useful problem/comparison content, but present it as one clear product story rather than two redundant sections.
2. **Real configurations** — show real Landing Page, Website and Dashboard configurations and meaningful examples of the corresponding selected sections/pages/features. Examples must be grounded in current generator support. This is product proof, not another independent wizard.
3. **What shapes the output** — explain how each meaningful choice changes dependencies, providers, configuration and files. Keep this explanatory and visually stable; do not duplicate the terminal's interactive controls or cause layout jumps.
4. **UI primitives** — retain the shadcn/ui story and supported primitives (Button, Card, Input, Label, Separator, Skeleton), with its real Tailwind CSS v4 condition and selected-component dependency implications.
5. **Validated output** — retain the real staging, generated-file/import checks, conditional TypeScript checks, selected lint path and build-validation story. Make it clear what the generator genuinely checks; never depict a simulated success as a real build.

Also preserve the existing real CLI video and chapter navigation, npm information, capabilities overview, relevant workflow explanation, final CTA and footer. Content can be reorganized to form a coherent story, but must not be silently removed to make the new hero fit.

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

### 0.9 Corrected high-level page order

Use this as the starting product story; tune the sequence after reviewing the actual content in each section:

1. Header and navigation.
2. Hero: headline/copy plus the continuous interactive CLI terminal, with terminal extending toward the right edge.
3. npm trust/activity, using npm brand identity and correctly labelled periods.
4. **Two approaches**.
5. **Real configurations** (Landing Page, Website, Dashboard examples grounded in the generator).
6. **What shapes the output** (explanatory dependency/file architecture view; no duplicate configurator).
7. Capabilities overview (informational; terminal owns actual selections).
8. **UI primitives** (the conditional shadcn/ui story).
9. Real CLI recording (Watch).
10. **Validated output** and reliability proof.
11. Final CTA with the real npm command and npm package link.
12. Footer.

A separate numbered workflow/stepper section is not required. Keep workflow copy only when it adds information beyond what the terminal and the real CLI recording already demonstrate.

### 0.10 Phased implementation and terminal design gate

The revised direction is approved for implementation, with delivery performed one component or section at a time.

- Start with the header. Complete its layout, destinations, responsive menu, theme states, focus states and accessible interactions before moving down the page.
- Keep each implementation pass scoped to its named component or section. Verify the pass before beginning the next one; do not let a later section's work leak into the current pass.
- Rework the hero after the header. The hero must replace the current form-like preview with the single continuous terminal experience described in §0.1–0.3.
- **Before writing terminal implementation code**, prepare and review a scene-by-scene storyboard: initial ready state, command reveal, CLI introduction, each real question, the available choices, which questions are optional or conditional, how selected answers enter the transcript, how the next prompt follows, and the expected-output summary.
- Map every prompt, option, default, skip rule and output effect to the audited generator source. Record the exact package version and generator commit used for the demo snapshot. Do not invent prompt wording or conditional behavior.
- Plan the terminal's presentation controls and interaction behavior: keyboard and pointer selection, pause/continue, replay/reset, bounded internal scrolling, stable viewport, mobile behavior and reduced-motion fallback.
- Plan the Three.js/WebGL scene in the same storyboard. Each meaningful scene must respond to a real terminal choice; the terminal remains dominant. Include lazy loading, offscreen/idle pause, WebGL fallback and performance limits.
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

The hero asset plan is now explicit in §4.2 and the §18 section table. Use the hero as one composed scene, not a stack of unrelated images:

1. Theme-aware paper/ink section surface.
2. Optional locally stored Pexels/Unsplash material texture at the far-right edge, behind the Three.js scene only.
3. Three.js modules representing the selected project architecture, with the existing framework SVG as the static/reduced-motion/WebGL fallback.
4. Opaque Carbon terminal UI in the foreground; prompts and history stay semantic DOM.
5. Clean copy and CTAs on the left with no photograph behind them.

The optional photograph is not a requirement to ship. It must be a standard free-license image and its creator/source/license must be documented. The design must look complete without it; the photo is only added if it contributes depth without competing with the terminal. Keep mobile free of stock-photo backgrounds.

### 0.13 Audited terminal storyboard — source snapshot

The browser demo must follow the interactive prompt order in `VishalChoudhary01/NextJS-Master-Setup`, package **0.4.2**, source commit `57365529bf3887129d814f1a00d63b37e27e2ea8` (audited 15 December 2026). The primary source is `src/wizard/index.js`; output effects are checked against `src/packages/manifest.js`, `src/templates/shadcn.js`, `src/cli/main.js` and `src/validation/pipeline.js`.

**Session start**
- Reveal `$ npx nextjs-master-setup@latest`.
- Use the command with no project-name argument so the actual `Project name` prompt appears. The text input uses the CLI placeholder `my-site` and the same project-name validation.
- Reveal one question at a time. Stop autoplay at every answerable prompt until the visitor chooses. Previous answers stay in terminal history.

**Foundational prompts, in source order**
1. `Project name` — text input.
2. `What are you building?` — Landing Page, Website, Dashboard.
3. `Language` — TypeScript, JavaScript.
4. `Package manager` — npm, pnpm, Yarn, Bun; reflect the detected package-manager default only when it can be detected truthfully.
5. `Styling` — Tailwind CSS v4, Global CSS.
6. `Code quality` — ESLint, Biome, None.

**Core capability prompts, in source order**
7. `Use React Compiler?` — yes/no, default yes.
8. `Add Motion?` — yes/no, default yes except Dashboard defaults no.
9. `Add Lenis smooth scrolling?` — yes/no, default yes except Dashboard defaults no.
10. `Add dark / light / system theme?` — yes/no, default yes.

**State and data prompts, in source order**
11. `Add Redux Toolkit?` — yes/no, default no.
12. `Add Zustand state management?` — yes/no, default no.
13. `Add TanStack React Query?` — yes/no, default no.
14. `Add React Hook Form?` — yes/no, default no.
15. `Add Zod validation?` — yes/no, default no.

**UI prompts and conditions**
16. `Add React Icons?` — yes/no, default yes.
17. `Add Lucide Icons?` — yes/no, default no.
18. Ask `Add shadcn/ui?` only when Tailwind CSS v4 is selected; yes/no, default no.
19. Ask `Add clsx?` and `Add tailwind-merge?` only when Tailwind CSS v4 is selected and shadcn/ui is not selected. Defaults: clsx no, tailwind-merge yes.
20. If shadcn/ui is selected, show the multi-select `shadcn/ui components`: Button, Card, Input, Label, Separator, Skeleton. Default selection is Button and Card. The user can select zero or more components. In this branch, do not ask clsx/tailwind-merge because shadcn supplies that dependency chain.

**Project-template prompts**
21. `Generate a Navbar?` — yes/no, default yes.
22. For Landing Page only, `Landing sections` multi-select: Hero, Features, Testimonials, Pricing, FAQ, CTA. Defaults: Hero, Features, CTA.
23. For Website only, `Website pages` multi-select: About, Contact, Projects, Blog. Defaults: About, Contact.
24. For Dashboard only, `Dashboard features` multi-select: Overview, Users, Settings, Products, Orders. Defaults: Overview, Users, Settings.

Optional yes/no prompts are still real prompts; they are not silently omitted. Conditional prompts above must be skipped exactly when their condition is false. Multi-select prompts are optional and allow an empty selection.

**After the visitor completes the wizard**
- Show the CLI intro with version 0.4.2 and a compact summary reflecting the actual answers: package manager, language, styling and selected capabilities.
- Show an **Expected output preview** derived from the audited dependency manifest and architecture rules. Use "Expected" or "Preview" language.
- Do not show fake npm install success, files-written success, build success, typecheck success or lint success in the browser. Those operations belong to the actual CLI and existing real-run video.
- The real CLI performs preflight, creates a staging project, writes selected architecture, installs dependencies, validates generated-file/import integrity, builds the project, conditionally runs TypeScript typecheck, conditionally runs ESLint or Biome, and promotes only after validation succeeds. Represent these steps only as an explanatory outline unless showing an actual captured run.

**Terminal interaction behavior**
- Keyboard: arrow keys move through single-select choices; Enter confirms; Space toggles multi-select items; text input accepts normal typing. Pointer/touch remains available.
- Show the CLI-like current line and selection marker; do not convert choices into a grid of web cards.
- Stop automatic playback at decisions. Continue only after the visitor answers; Pause affects only scripted command/output reveal, not user input.
- Reset/replay clears the transcript and restores the initial command state. Provide a practical way to revisit or edit earlier answers without implying this is part of the actual CLI's terminal API.
- Keep a fixed terminal viewport with internal scroll. Scroll-follow must not fight a visitor who manually scrolls.
- Keep prompt changes inside a stable viewport so page/hero height does not jump. Respect reduced motion and provide a static transcript/fallback.

**3D scene response map**
- Project type changes the base structure: Landing Page = one focused composition; Website = connected page modules; Dashboard = a denser application grid.
- Language changes code/file markers only; do not imply a different runtime architecture.
- Styling changes the styling layer (Tailwind utility layer versus Global CSS sheet).
- Optional selections add/remove modules only for capabilities actually selected: React Compiler, Motion, Lenis, theme, state/data providers, forms/validation, icon packages, shadcn and chosen primitives, Navbar, and project-specific sections/pages/features.
- The scene is supplementary and non-interactive; terminal is the only input surface. It must never intercept terminal pointer/keyboard input.
- Build the scene from a small set of reusable geometries and restrained brass line/edge highlights. No endless rotation, excessive bloom, or unsupported dependency/file representations.
- Pause when the hero is offscreen or the scene has no meaningful changes. Reduced motion, unsupported WebGL and low-power devices use the SVG/CSS fallback.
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

**Purpose:** Explain the choose-first generator and make the continuous CLI session the first, most convincing product interaction.

**Eyebrow:** `A CHOOSE-FIRST NEXT.JS GENERATOR`

**Primary headline direction:**

> A Next.js foundation shaped by your choices.

**Supporting copy direction:** Choose a project type, language, styling and optional capabilities. NextJS Master builds the matching dependencies and architecture, then validates the generated project before promoting it into the destination folder.

**Actions**
- Primary: **Explore the CLI** — focus/scroll to the hero terminal (`#hero-terminal`).
- Secondary: **Watch a real run** — jump to the existing real CLI recording (`#real-run-title`).
- Do not add a separate copy-command panel beside the terminal. The canonical command belongs inside the terminal transcript and may have its own copy control there.

**Canonical interactive-demo command:**

`npx nextjs-master-setup@latest`

Use the no-argument command so the real `Project name` question appears. The real CLI also accepts a project-name argument, but that path intentionally skips the name prompt and is not the walkthrough path.

**Desktop composition**
- Full-width editorial layout with content on the left and one continuous terminal experience on the right. Use a flexible asymmetric grid, not a fixed 5/7 or 7/5 template.
- The text column must have enough width for the headline and copy to wrap naturally.
- The terminal owns the visual weight, uses the available right-side width and may bleed flush to the viewport's right composition edge.
- The terminal is a real semantic DOM interface. Never render terminal text or controls into a raster image or WebGL canvas.
- Keep its black/Carbon surface opaque enough to protect code and prompt contrast. The 3D scene and optional image remain behind or around its outer silhouette.

**Mobile order**
1. Eyebrow, headline and supporting copy.
2. Primary and secondary actions.
3. Full-width terminal below the copy.
4. No stock-photo background on mobile; use a light CSS gradient or the existing static SVG fallback instead.

**Hero visual asset placement — intentional, not decorative filler**
- L0 / section surface: theme tokens only. Light theme uses the warm paper surface; dark theme uses Ink/Carbon. No full-section photograph.
- L1 / material atmosphere: at most one locally stored, wide abstract material photograph may sit behind the right-side 3D scene only. Preferred subject is a close-up of dark architectural metal, charcoal brushed material or a restrained brass-lit surface. It must have no people, laptops, code screens, visible text, logos or recognizable product. Crop it to the far-right background so it peeks around the terminal/scene rather than sitting underneath terminal content. Apply a theme-specific dark/light overlay, a soft mask and low contrast. Do not place it behind the headline, supporting copy or terminal text.
- L2 / interactive 3D scene: a transparent Three.js/WebGL scene occupies the right-side atmospheric region behind the terminal. It represents selected project architecture as modular structures; it is not a free-floating brand sculpture. Project type changes the base structure, while selected capabilities add/remove corresponding modules. Keep geometry and glow restrained so it never competes with CLI prompts.
- L2 fallback: reuse `public/brand/artwork/hero-framework.svg` as the static framework fallback, recoloured/opacity-adjusted for the active theme. It stays in the same right-side scene region and never moves behind the left copy.
- L3 / product interface: the accessible terminal DOM sits in front of the artwork with its own opaque near-black surface. All prompts, options, answer history, controls and expected-output text remain selectable, keyboard-accessible HTML.
- L4 / copy and controls: headline, explanation and CTAs stay on the clean section surface to the left, with no image overlay.

The photograph is optional and subordinate. First compose the 3D modules, terminal and SVG fallback. Add a photo only if it visibly improves depth after that composition is tested; never add an image merely to fill empty space.

**Free image asset policy**
- Pexels and Unsplash are acceptable sources for a standard free asset. Verify the individual photo page says it is free under the platform's standard license; exclude Unsplash+ or other paid-only assets.
- Download and self-host the selected asset; do not hotlink the source URL in the production page.
- Store the optimized, responsive asset under `public/images/hero/` (for example, `hero-material.webp` or AVIF). Preserve the original source page URL, creator/photographer, license, retrieval date and any attribution requirement in the asset note before shipping.
- Keep the image as a low-contrast atmospheric layer. The image must not become the main product explanation or reduce text/terminal contrast.
- If no genuinely suitable image is found, ship the designed gradient + SVG/WebGL composition without a photo. Do not substitute a generic laptop/developer stock photograph.

**Motion**
- Copy and terminal enter once with short, non-blocking transitions.
- The terminal types/reveals its command, then pauses at each visitor decision. A chosen answer is appended to the same transcript.
- The 3D architecture responds only to actual selected answers; no continuous idle rotation or fake progress.
- Respect reduced motion, pause when offscreen/idle and preserve the SVG fallback when WebGL is unavailable.

### 4.3 Product proof / npm trust

Keep npm trust signals visible near the top of the page, but quiet. Use the existing live npm version and download data. Never hardcode download counts, package versions or release claims.

Keep the existing `getNpmStats`/npm API flow and design a graceful unavailable state. If the API fails, omit the unavailable value or show a neutral fallback; never invent a number.

### 4.4 Problem and comparison

Bring the problem and comparison content into one coherent section:

- Conventional starter: start with too much, remove packages, delete unused files, repair configuration and then begin.
- NextJS Master: choose requirements first, generate matching dependencies and architecture, validate, then begin.

Use a simple side-by-side or before/after flow with one strong visual distinction. Avoid a crowded diagram or a large collection of decorative cards. The message is the difference in approach, not a claim that other tools are inherently broken.

### 4.5 Workflow explanation (no decorative stepper)

Explain the user journey only where it adds useful information beyond the terminal demo and real CLI recording. Do not automatically turn it into a connected sequence of numbered cards or a progress rail.

The product-level sequence is:

1. Choose the project type.
2. Choose language, package manager, styling and code quality.
3. Select capabilities.
4. Choose application structure.
5. Generate the selected architecture.
6. Validate the output.
7. Start building.

#### Required progress visual behavior

- Every step has a numbered step panel.
- A visible connector line links adjacent steps.
- Connector progress fills as the corresponding step completes.
- On completion, the step number transitions into a check mark.
- The active step receives a restrained animated brass border.
- Future steps remain neutral.
- Completed, active and future states must be visually distinguishable in both themes.
- The number-to-check transition must not change panel dimensions or shift nearby content.
- On mobile, preserve the connected sequence in a readable vertical flow or a deliberate horizontal scroll; do not shrink labels until they become illegible.

**Truthfulness rule:** progress must represent actual state in a real run, a captured recording or an explicitly labelled preview. Do not animate a progress line to 100% just to create activity.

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

The currently inspected generator flow is broadly:

1. Collect configuration and run preflight checks.
2. Create a staging project.
3. Scaffold the Next.js project.
4. Prepare package configuration and resolve selected package versions.
5. Write the selected architecture.
6. Install the project dependencies.
7. Validate generated files and imports.
8. Build the generated Next.js application.
9. Run TypeScript type checking only for TypeScript projects.
10. Run the selected code-quality path: ESLint or Biome when selected.
11. Promote the validated staging project to its final destination.

Keep conditional steps conditional. Do not imply every project runs TypeScript checks, ESLint and Biome together. Do not describe promotion as complete until validation has actually passed.

Use the same connected progress visual rules described above. The technical pipeline is more detailed than the product-level workflow; do not collapse the two into one inaccurate sequence.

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
- The progress line and number-to-check transformation must follow the actual progress state.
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
4. Two approaches: conventional starter cleanup versus choose-first generation.
5. Real configurations: Landing Page, Website and Dashboard examples.
6. What shapes the output: dependency, provider, configuration and file effects.
7. Capabilities overview (informational; no duplicate configuration controls).
8. UI primitives: conditional shadcn/ui path and supported components.
9. Real CLI video proof.
10. Validated output and reliability.
11. Final CTA.
12. Footer

The existing page currently renders some sections in a different order. This sequence follows the clarified product story: understand the choose-first idea, see real project examples, understand what choices change, inspect the UI path, watch a real run, then understand validation. The hero terminal is the only interactive configuration surface; there is no second wizard lower on the page.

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

- Primary visual: the abstract open-framework brand mark interpreted as a modular 3D assembly.
- Placement: inside the hero section's right visual region, behind the terminal/configuration window and beside the copy. It must not sit behind the headline or reduce CTA contrast.
- Desktop crop: object weighted to the upper-right and right edge, with enough negative space around the terminal.
- Tablet: reduce its scale and opacity; keep it behind the visual column.
- Mobile: replace the WebGL scene with the static SVG fallback or omit the decorative object if it makes the terminal cramped.
- It is a background visual for the hero section, not a card thumbnail, avatar or standalone illustration inserted between paragraphs.

Create or retain a vector fallback at public/brand/artwork/hero-framework.svg. If a raster artifact is produced for a richer background treatment, keep it transparent, text-free and theme-neutral; apply it through the hero section background layer or an absolutely positioned decorative wrapper. Do not bake copy, button labels, terminal text or logos into the artifact.

### Final CTA artifact

Reuse the hero framework artwork as a restrained background crop in the final CTA. Use a different position/scale and lower contrast rather than creating a second unrelated illustration. Keep the copy and command area visually clear.

### Sections that do not need image artifacts

| Section | Background treatment |
|---|---|
| Header | Theme surface, subtle bottom border after scroll; no image. |
| npm trust strip | Surface tint and thin separators; no image. |
| Problem | Typography and a simple CSS/SVG process diagram; no raster art. |
| Comparison | Two clear process columns and connector rules; no raster art. |
| Workflow | Connected SVG/CSS timeline; no raster art. |
| Interactive wizard | Real DOM terminal and output tree; no background image behind terminal text. |
| Capabilities | Category icons and dependency/output details; no image. |
| Project examples | Functional file-tree/application previews; not stock screenshots. |
| shadcn/ui | Actual component examples or accurately rendered component primitives; no image. |
| CLI proof | The existing real video and poster are the content, not decoration. |
| Validation | Connected process diagram built from DOM/SVG; no background grid or raster image. |
| Reliability | Typography and concise trust points; no image. |
| Footer | Plain Carbon/Ink surface and separator; no dot grid or large artwork. |

Do not reintroduce the current generic hero dot grid or the subtle full-section grids used by the current conditional-generation and validation sections. Prefer whitespace, border rules and actual diagrams over decorative patterns.

## 15. Hero composition, layers and interaction

### Layout

**Desktop, 1280px and wider**
- Use an asymmetric 12-column composition: approximately 5 columns for copy and 7 for the visual.
- The copy column contains, in order: eyebrow, headline, supporting paragraph, action row, command block and compact trust metadata where it fits.
- The visual column contains one modular 3D scene and one terminal preview window. The terminal is the foreground product surface; the scene remains behind/around it.
- Keep the terminal large enough for several prompt lines to be readable. Do not squeeze it into a narrow floating card.
- The hero should feel composed rather than like two unrelated columns. Align the terminal's vertical center with the main headline/action region.

**Tablet**
- Keep the two-column composition only while each column remains readable. At narrower tablet widths, place copy first and terminal/art below.
- Reduce or remove background geometry before reducing terminal text size.

**Mobile**
- Stack eyebrow, headline, description, actions, command and terminal in that order.
- Hide the full WebGL scene and use its static fallback at most; the terminal is more important than the artwork.
- Allow action buttons and metadata to wrap naturally. Do not stretch small labels to full width.

### Hero layers

1. Paper/Carbon theme surface.
2. Very subtle architectural light/shadow treatment; no dot grid.
3. 3D open-framework object or static SVG fallback.
4. Theme-aware contrast mask between artwork and content.
5. Copy and action content.
6. Terminal window in the foreground.

The terminal window gets the strongest surface contrast and the most legible border. Use the approved 6px panel radius. The hero background artwork should never make the terminal look translucent or reduce code contrast.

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
| Hero object assembly | 700–1100ms | Handled by the 3D scene timeline, not DOM text. |

Use a shared easing curve close to cubic-bezier(0.22, 1, 0.36, 1). Keep stagger intervals around 40–70ms. Avoid spring overshoot for technical UI. All motion must respect prefers-reduced-motion.

### Three.js / WebGL — hero brand object only

**Decision:** use Three.js for the hero's modular 3D brand object if the implementation prototype meets the performance and fallback requirements. Three.js is not currently in the landing repository's dependencies; it is a planned, justified addition, not an existing capability.

- Use one isolated client component and one canvas.
- Keep Three.js out of the initial critical page bundle through lazy/dynamic loading.
- Build the geometry from the approved open-framework symbol: separate modular pieces, central negative space, clear silhouette.
- Materials should be restrained brass/ink, with controlled edge highlights. Do not use mirror-like gold, heavy bloom, neon emissive glow or glass materials.
- Camera angle: shallow three-quarter perspective with a stable composition. The object should read as a deliberate brand sculpture, not a random rotating cube.
- Initial assembly: modules begin slightly separated, move into their slots and settle into the framework. A subtle edge-light sweep can occur once after assembly.
- On wizard selection changes, only the relevant modules change state: selected modules move into place or gain a clear active edge; deselected modules move back to a quiet outline/rest state.
- A change in project type can alter the module arrangement subtly, but do not rebuild the entire scene or make every selection cause a large animation.
- Idle state is nearly static. No perpetual 360-degree rotation.
- Optional pointer response is limited to a few degrees of camera/object parallax on capable desktop devices. Disable it on touch/mobile.
- Stop rendering when the scene is settled. Pause when outside the viewport or when the tab is not visible. Avoid an always-running animation loop.
- Use a device-pixel-ratio cap and avoid expensive post-processing.
- Do not let WebGL be required for content, navigation, theme or terminal operation.

**Fallback:** the same mark must render as a static SVG with the same silhouette and theme colors. Show that SVG immediately while the WebGL chunk loads. If WebGL is unsupported, context creation fails or the scene is disabled by reduced-motion/performance policy, keep the SVG. Do not show an empty canvas.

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
- Visitors can select answers, move backwards/forwards, pause or resume the preview, and see output consequences.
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

The wizard also supports non-interactive --yes and language flags --js / --ts. The preview does not need to advertise CLI flags as wizard questions, but it must not contradict their behavior.

These are generator-specific facts, not permanent design copy. The generator source and versioned demo snapshot must be checked again at implementation time.

### Terminal panel layout

**Desktop**
- Use a two-panel layout inside the interactive wizard section.
- Left panel: terminal transcript and current prompt, around 55–60% of the content width.
- Right panel: live consequence preview, around 40–45%, showing selected dependencies and a conditional file tree.
- Above the two panels: compact step rail with groups such as Project, Foundation, Capabilities, UI and Structure. Generation/validation is a separate post-choice phase.
- Keep the whole section within the shared content width; do not create a full-viewport command-line wall.

**Mobile**
- Stack terminal first, output preview second.
- Keep prompt options and answer controls full-width only where required for touch interaction; small status labels remain content-sized.
- Long commands and long file paths scroll within their own code region rather than causing page-level overflow.
- The step rail becomes a readable vertical stepper or a horizontal scroll row with clear active position.

### Terminal visual hierarchy

1. Small window title/terminal label.
2. Command line, with a visible prompt marker.
3. Current question in stronger text.
4. Options as plain terminal-like rows; selected answer receives a restrained left marker and accent text/background.
5. The confirmed answer appears as a concise transcript line.
6. The next question replaces/enters below it; preserve enough previous context to make the flow feel continuous.
7. The summary state lists the selected configuration and then hands off to the output preview.

Use IBM Plex Mono for commands, questions, options, paths and technical output. Explanatory headings outside the terminal use Instrument Sans. Keep terminal line height comfortable and text contrast high in both themes.

### State machine and animation choreography

The preview should be data-driven, not a fixed sequence of hand-authored terminal fragments. Model each question with an ID, prompt text, input kind, options, default, group, condition and source mapping.

Recommended state sequence:

1. idle: show command and a visible Start/Replay action.
2. command: reveal the command line once.
3. prompt: show the active question and valid choices.
4. answer: highlight the visitor's selected answer and add it to the transcript.
5. advance: transition to the next eligible prompt.
6. summary: show the collected configuration.
7. output: update dependency list and generated file tree from the selected values.
8. paused: retain the exact current state; resume without restarting.
9. complete: stop at the summary/output state. Do not loop endlessly.

Motion choreography:
- Command appears with a short left-to-right reveal; do not type every character in a way that delays the content.
- Question text fades in with a small vertical movement.
- Options appear with a short stagger; selected answer receives an animated left marker/check.
- On confirmation, keep the answer in the transcript and move the current prompt forward.
- Use AnimatePresence with a stable question ID for the current prompt; do not remount the entire terminal on every answer.
- Use layout animation for the output dependency list and file tree so additions/removals are visible without a full panel flash.
- The cursor may blink subtly while waiting for input; disable the blink under reduced motion.
- Auto-play runs one complete preview sequence when the user starts it or when the hero teaser first enters view. It pauses at completion. The visitor can replay it. Do not run an infinite auto-loop.
- Pause auto-advance while a visitor is interacting with options or keyboard focus is inside the wizard.
- Do not hijack page scrolling to control terminal playback.

### Real progress behavior

The step rail represents completed wizard groups, not a fabricated percentage:
- A group becomes active when its first visible question is reached.
- It becomes complete only when every currently applicable question in that group has an answer.
- Conditional questions that do not apply are skipped; they must not block completion.
- The connector line fills only as the next group becomes active/completed.
- A completed numbered panel transitions to a check mark without changing its dimensions.
- Future groups remain neutral.
- The generation and validation status appears only in the separate real-run recording or as a clearly labelled illustrative post-wizard preview.

### Output panel behavior

The right-side output must be derived from the selected choices and the generator's source behavior:
- Dependency names come from the dependency manifest.
- File paths come from the architecture/template generation logic.
- Conditional questions must affect the output: for example, shadcn appears only on the Tailwind path; selecting shadcn hides the separate clsx/tailwind-merge questions because shadcn owns those dependencies.
- TypeScript versus JavaScript changes file extensions in the preview.
- Landing Page, Website and Dashboard show their own selected sections/pages/features.
- Selecting no capability must remove its dependency and integration from the preview.
- Do not invent dependency counts, package versions, installation output or successful build states.
- Label the right panel as a generated-structure preview until it is tied to a captured real run.

### Data-source contract

Keep a versioned landing-site snapshot under src/data/cli-preview/, with:
- wizard-schema.js: the prompt order, option IDs, defaults and conditional rules.
- dependency-effects.js: selected capability to package dependency mapping.
- file-effects.js: selected capability/template to output path mapping.
- default-scenario.js: a curated walkthrough used by the hero teaser.
- metadata.js: generator package version, source repository commit and last audit date.

The generator repository remains authoritative. The landing site's snapshot must name the generator version/source commit it represents. Update it whenever the CLI wizard, manifest or architecture changes. Do not import arbitrary files across repositories at runtime and do not quietly let the website's preview drift away from the actual CLI.

## 18. Section-by-section layout, background, interaction and icon plan

The following table is the implementation checklist for every page section. Icon names refer to Lucide React unless the source is explicitly listed as Simple Icons from the already-installed react-icons package.

| Section | Layout and visual layers | Background / artifact | Motion and interaction | Icon plan |
|---|---|---|---|---|
| Header | One compact horizontal row. Brand lockup left; primary anchors in the middle; theme control and CTA on the right. GitHub and npm are intentionally omitted from the header; their links belong in the footer or relevant product sections. Sticky after scroll with a thin border and stable height. Mobile uses an accessible menu overlay. | Theme surface, subtle bottom border after scroll; no art. | Small opacity/border change on scroll; menu enters/exits with opacity and short vertical movement. Theme glyph cross-fades once. No animated nav underline chasing the pointer. | Filled custom SVG menu/theme glyphs; AnimateIcons arrow on the CTA. No social/package icons in the header. |
| Hero | Full-width flexible asymmetric layout; copy at left, continuous DOM terminal at right with viewport-edge bleed. Mobile: copy/actions → full-width terminal. | Theme surface + optional local material photo only behind the far-right 3D scene; scene responds to terminal choices; existing framework SVG is the static fallback. No photo beneath text or terminal content. | Command reveal, user-paced conditional CLI prompts, answer history; selected project type/capabilities assemble or remove matching 3D modules. No idle spin or simulated generation success. | Terminal, Copy, Check, Play, ArrowRight. |
| npm trust strip | Slim row directly below hero. Version and download signal in one restrained line with dividers, not three oversized statistic cards. | Surface tint, no art. | Numbers may use the existing animated-number component only when real values arrive. Loading state uses text skeletons; unavailable value is omitted or explained. | Download, Package; SiNpm. |
| Problem | Section heading followed by one readable process diagram showing excess setup work: remove packages, remove unused files, repair configuration, then start. | Page/surface token; simple CSS/SVG connectors only. | Nodes reveal once in order; no looping warning animation. Diagram remains static under reduced motion. | PackageX, Trash2, Wrench, Clock3. |
| Comparison | Two clear columns: conventional starter cleanup versus choice-first generation. Use aligned step lists, not stacked floating cards. The generator side gets the brass active line, not a giant gold panel. | Secondary surface; no image artifact. | Connector/step states reveal once. Do not imply all other starters behave identically or make unsupported performance claims. | ListChecks, ArrowRight, CheckCircle2. |
| Workflow | Desktop connected horizontal timeline with consistent numbered step panels; tablet may wrap into two rows; mobile becomes a vertical connected line. Steps: project, foundation, capabilities, structure, generate, validate; “start building” is the outcome. | Plain surface plus the timeline's own SVG/CSS line; no background art. | Connector fills from actual represented state; number morphs to check on completion; active panel receives a restrained animated brass border. In the static marketing section, reveal the sequence as the visitor scrolls—do not pretend a live generation is happening. | PanelsTopLeft, Code2, SlidersHorizontal, FolderTree, Layers, ShieldCheck, Rocket. |
| Interactive wizard / conditional generation | Full terminal panel on the left and generated dependency/file preview on the right. Compact group progress rail above. Mobile stacks terminal then output. | Neutral section surface; terminal has its own opaque Carbon/Ink panel. No image behind terminal copy. | Full state machine in section 17. Options are actionable; selected choices update dependency and file output. The Motion Yes/No example remains a concise comparison within this experience, not a decorative toggle. | Terminal, CircleHelp, ChevronRight, Check, FolderTree, FileCode2, Package. |
| Capabilities | Category navigation plus a single content/output panel. Desktop can use category rail + selected category details; mobile uses horizontal scroll tabs and one full-width content panel. | Page background; no image artifact. | Category selection updates details and output explanation. Content changes use a short fade/layout transition. | Code2, Palette, ShieldCheck, Database, Workflow, Blocks, SlidersHorizontal. |
| Project examples | Three distinct selectable examples: Landing Page, Website, Dashboard. Each has a small project-type identity, concise description and a truthful file-tree preview. Selected example is clear without excessive elevation. | Surface background; use actual DOM file-tree preview, no stock imagery or raster artifact. | Selecting an example switches the tree and template description. Animate only the changed rows. | PanelsTopLeft, Globe, LayoutDashboard, FolderTree, FileText. |
| shadcn/ui | Two-part layout: conditional process on one side, selected component/output preview on the other. Make it clear this path exists only with Tailwind CSS v4. | Page background; real component previews, no background art. | Component selection updates the dependency/config output from the current generator rules. | Blocks, Square, Component, Check. |
| CLI proof | Real video takes the primary width. Chapter navigation and trust copy form the secondary column; tablet/mobile move chapters below the video. | Carbon section or Carbon media stage; the existing video and its poster are the only visual media. | Native video controls remain. Chapter selection seeks to the real timestamp and active chapter follows currentTime. No autoplay. | Play, Pause, RotateCcw, SkipBack, SkipForward, ExternalLink. |
| Validation | One connected pipeline diagram: generated file/import integrity, build, conditional TypeScript typecheck, and selected lint/format tool. Optional stages must be labelled as conditional. | Secondary surface; DOM/SVG process line, no grid image or background artifact. | Sequence enters in order. A step changes to success only when describing a real captured result; otherwise labels it as the generator's pipeline. | FileCheck2, Hammer, ShieldCheck, CheckCircle2. |
| Reliability | Compact group of proof points explaining staging, cleanup on failure and promotion only after validation. Do not turn these into a generic three-card feature grid. | Page background; no image. | One-time stagger reveal; no status animation pretending to run a project. | ShieldCheck, GitBranch, PackageCheck, FileCheck2. |
| Final CTA | One focused closing composition: heading/copy left or centered, primary action and canonical command grouped together. The command remains independently copyable. | Carbon section; reuse the hero framework artwork as a faint background crop, behind the content. | Subtle one-time reveal; copy state animates from Copy to Check. No large 3D interaction here. | Copy, Check, ArrowRight, ExternalLink. |
| Footer | CTA and footer share a continuous dark surface. Footer begins immediately below the CTA with a thin divider, not a large blank gap. Desktop: brand column plus Product, Resources and Community link groups. Tablet: 2-column groups. Mobile: brand first, then compact two-column link groups that wrap naturally, followed by bottom metadata. | Carbon/Ink surface, thin border; no dot-grid, no separate illustration. | Simple hover/focus colour change; back-to-top scroll is smooth and respects reduced motion. | ArrowUpRight, ArrowUp; use SiGithub and SiNpm only where external brand links need marks. |

### Icon system rules

- Use lucide-react for static interface and concept icons where its restrained shape is the right fit.
- Use @animateicons/react selectively for meaningful micro-interactions. Prefer its bold Huge set when a stronger mark is appropriate; confirm each named export against the installed package before use.
- Use filled custom SVG geometry for compact controls that should read as solid shapes, especially the theme switch and mobile menu. Do not use thin outline glyphs for these controls.
- Use react-icons/si only for actual brand marks such as GitHub and npm. Do not approximate a company logo with a generic icon. The npm mark uses its recognizable red brand colour.
- AnimateIcons should communicate interaction, not decorate every icon. Keep animations short, hover/focus-triggered and reduced-motion aware; never animate every bullet or card.
- Default icon size: 16px inline, 18px in controls/navigation, 20px in section/category markers. Keep weight and alignment consistent.
- Icon-only controls and external links require a meaningful accessible name, tooltip/title and visible keyboard focus. These names support accessibility; do not add visible duplicate labels just to explain a brand mark.

### Scroll-reveal and parallax rules

- Use scroll reveals as editorial pacing on selected sections, not as an effect applied to every element. Prioritize the problem diagram, comparison, workflow sequence, capability details, validation pipeline and final CTA.
- Reveal semantic content once when it enters view. Keep the initial offset restrained (about 10–14px), opacity transitions around 420–650ms, and child stagger around 45–75ms. Do not hide meaningful content behind a long sequence.
- Use Motion's in-view and scroll-progress primitives instead of React state updates on every scroll event. Keep layout stable; animate opacity and transforms, not dimensions.
- Reserve parallax for decorative artwork and depth layers: the far-right hero framework scene and the final CTA artwork. Use small travel (roughly 12–24px), never apply parallax to headings, body copy, navigation or the interactive terminal.
- Keep Lenis smooth scrolling subtle and preserve native anchor, keyboard and touch behavior. Do not hijack scroll input or make content depend on scroll velocity.
- Under prefers-reduced-motion, render content in its final visible state, remove parallax and stagger, and keep the interface fully usable.

## 19. Loader and first-paint behavior

**Do not add a blocking full-screen splash loader to this landing page.** The page is content-led and can render useful server content immediately. A full-screen logo animation would delay the visitor from seeing the product and would make normal page loading feel slower.

Use a branded loader state only for the hero's optional WebGL scene:

1. The server-rendered hero and a static SVG brand mark render immediately.
2. The Three.js chunk loads only when the hero visual is near the viewport.
3. While it loads, the SVG remains visible; never show a blank canvas.
4. Once ready, the separated modules assemble into the complete framework over roughly 700–1000ms.
5. A single subtle edge highlight passes over the object and it settles into its idle state.
6. If loading fails, the static SVG remains and the rest of the hero is fully usable.

No fake percentage, no spinner over the whole page and no loader that waits for npm stats or the video. Use local loading states where they belong:
- npm stats: compact text skeleton, then value or unavailable fallback.
- video: existing poster while media is not loaded.
- hero scene: static SVG fallback.
- interactive wizard: show the first prompt immediately; do not hold the terminal behind a global loader.

If reduced motion is enabled, skip the assembly and show the complete static mark. The loader must never prevent keyboard or screen-reader access to the page.

## 20. Smooth light/dark theme transition

The current code has a theme-transition implementation that needs refinement before the redesign:
- Providers currently passes disableTransitionOnChange to the custom ThemeProvider.
- ThemeToggle currently fades the entire body with inline opacity and timeouts.
- The global stylesheet applies transitions to a very broad list of nested elements.

Replace this with a deliberate token-based transition:

1. Keep the existing light/dark/system preference and localStorage behavior.
2. Apply the resolved theme class and color-scheme to the root element.
3. Add the transition class immediately before a user-initiated theme change.
4. Transition only theme-dependent properties: background-color, color, border-color, outline-color and subtle shadow changes.
5. Use approximately 220–300ms with the shared easing curve.
6. Remove the transition class after the transition completes, with a bounded fallback in case no transition event fires.
7. Do not fade the entire body, hide the page, change layout dimensions or transition transforms on every element.
8. Keep WebGL material colours and SVG currentColor/theme tokens synchronized with the active theme; do not remount the entire scene just to recolour it.
9. Animate the Sun/Moon glyph with a small opacity/rotation crossfade, not a large spin.
10. Under prefers-reduced-motion, make the colour change immediate.

Update the provider configuration so it does not inject a global no-transition rule during the designed transition. Keep hydration stable: initialize the root theme before the first visible paint so a stored dark preference does not flash the light palette. The theme control must retain its accessible name (for example, “Switch to dark mode” / “Switch to light mode”).

Audit both themes for every section, terminal state, video surround, SVG artwork, borders, selected wizard options and footer. Brass must remain a restrained accent and meet contrast requirements; never assume pale brass on paper or antique brass on Carbon is readable without testing.

## 21. Footer composition in detail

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
- WebGL-to-SVG fallback under a disabled WebGL context and reduced-motion setting.
- Wizard back/next, conditional prompt skip, reset, pause/resume and completion.
- Focus retention when a wizard prompt changes; focus must not be lost or moved unexpectedly.

## 23. Implementation sequence updated for this specification

1. **Audit and lock source data:** confirm the current published CLI version, source commit, wizard prompts, defaults, dependency manifest, architecture writer and validation pipeline. Record the snapshot metadata.
2. **Foundation and theme:** implement the final Ink & Brass tokens, font loading, radius/spacing rules, root theme initialization and smooth theme transition.
3. **Header and hero without WebGL:** complete layout, responsive navigation, terminal teaser, command copy and static SVG framework. This gives a complete page even before 3D work.
4. **Hero WebGL scene:** add Three.js only after the static composition is approved. Implement lazy loading, scene assembly, selection response, visibility pause, reduced-motion behavior and SVG fallback.
5. **Page story sections:** implement npm trust, problem, comparison and connected workflow in the final order.
6. **Wizard preview and output:** add the versioned schema, conditional prompts, dependency/file effects, actual selection state, progress groups and interaction controls.
7. **Capabilities, examples and shadcn:** map these sections to the current generator options and generated architecture.
8. **Proof and trust:** refine the real video/chapter layout, validation story and reliability section without fabricating run results.
9. **CTA and footer:** complete the continuous closing block and real external links.
10. **Responsive/accessibility/performance pass:** check themes, keyboard/touch, reduced motion, zoom, WebGL fallback and all target viewport widths.
11. **Verification:** run the existing lint and build scripts; manually test all preserved functions and the wizard branches.

Do not start implementation by building the Three.js object. First create the complete static hero and terminal experience. The 3D scene is an enhancement, not a dependency for the page to work.

## 24. Design sign-off checklist

- [ ] The intended page order in section 13 is implemented.
- [ ] Every section has a clear purpose and a deliberate layout.
- [ ] Only the hero and final CTA use abstract brand background artwork.
- [ ] The footer follows directly after the CTA on the same dark surface.
- [ ] Hero layers keep the copy and terminal readable.
- [ ] Motion animates semantic DOM content; Three.js only animates the hero brand object.
- [ ] WebGL is lazy-loaded and has a visible SVG fallback.
- [ ] The hero scene assembles once and settles; it does not rotate forever.
- [ ] The terminal wizard follows the actual CLI prompt order and conditional branches.
- [ ] The dependency and file preview reacts to actual wizard state.
- [ ] The terminal preview is clearly distinguished from a real CLI run.
- [ ] Progress connectors fill only when the represented steps complete.
- [ ] The loader never blocks the page or hides useful content.
- [ ] Theme changes are smooth, scoped and reduced-motion aware.
- [ ] All icons are mapped to a real interface purpose and come from existing icon packages.
- [ ] Light/dark contrast, mobile wrapping, keyboard focus and no-overflow behavior pass.
- [ ] Existing npm stats, video, metadata, SEO, PWA and service-worker features are preserved.
- [ ] No application code or CLI behavior has been changed as part of this design-document update.
