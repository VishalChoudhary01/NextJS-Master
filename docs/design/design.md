# NextJS Master — Landing Page Design Specification

**Status:** Implementation baseline  
**Repository:** `VishalChoudhary01/NextJS-Master`  
**Branch:** `feature/abstract-brass-brand-identity`  
**Document:** `docs/design/design.md`  
**Product:** NextJS Master  
**CLI package:** `nextjs-master-setup`

This document is the source of truth for the landing-page redesign and its implementation. It extends the visual direction in [brand-identity.md](./brand-identity.md). The Figma exploration is not a dependency for implementation; build from this specification and refine the result in the running application.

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

Use the shared `Container` with its 1280px maximum width and responsive horizontal padding as the starting layout constraint. Adjust only when a section has a clear reason to do so. Avoid fixed-height text areas and excessive blank space between related content.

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

**Purpose:** Explain the product in one glance and show the generator experience without pretending the visitor is already running a CLI.

**Eyebrow:** `CONDITION-DRIVEN NEXT.JS GENERATOR`

**Primary headline:**

> Build the project you need. Leave out what you don't.

**Supporting copy:** Explain that the visitor chooses project type, language, styling and capabilities, and that the generator creates the matching Next.js foundation without carrying unnecessary dependencies or architecture.

**Actions**
- Primary: **Create a project** — take the visitor to the get-started command.
- Secondary: **Watch the real CLI run** — take the visitor to the real video.
- A compact, independently copyable command block.

**Canonical command:**

`npx nextjs-master-setup@latest my-project`

Use one shared command constant for the hero and final CTA. Do not invent a different package name or use an outdated command.

**Desktop composition**
- Asymmetric two-column layout, approximately 7/5 across a 12-column grid.
- Copy and actions on the left.
- Generator/configuration preview on the right.
- Keep the heading readable and the copy to a controlled line length.
- Any brand artwork sits behind or beside the preview, never over the headline or CTAs.

**Mobile order**
1. Eyebrow and headline.
2. Supporting copy.
3. Primary and secondary actions, wrapped naturally.
4. Copyable command.
5. Generator preview.

Do not force small text, chips or controls to stretch to full width. The primary CTA may become full width only where it clearly improves the mobile action hierarchy.

**Brand visual**
Use the open modular framework as a restrained visual metaphor for assembling selected capabilities. Prefer an SVG/CSS first version. A WebGL version is optional, not a reason to add Three.js automatically; the current landing package does not list Three.js. Add a 3D dependency only after a real visual prototype demonstrates a clear improvement and its bundle/performance cost is measured.

### 4.3 Product proof / npm trust

Keep npm trust signals visible near the top of the page, but quiet. Use the existing live npm version and download data. Never hardcode download counts, package versions or release claims.

Keep the existing `getNpmStats`/npm API flow and design a graceful unavailable state. If the API fails, omit the unavailable value or show a neutral fallback; never invent a number.

### 4.4 Problem and comparison

Bring the problem and comparison content into one coherent section:

- Conventional starter: start with too much, remove packages, delete unused files, repair configuration and then begin.
- NextJS Master: choose requirements first, generate matching dependencies and architecture, validate, then begin.

Use a simple side-by-side or before/after flow with one strong visual distinction. Avoid a crowded diagram or a large collection of decorative cards. The message is the difference in approach, not a claim that other tools are inherently broken.

### 4.5 Workflow and connected progress

Show the user journey as a connected sequence, not isolated numbered cards.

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

### Explore — interactive preview

This is a front-end preview of the configuration choices. Label it clearly, for example **Interactive configuration preview** or **Explore the choices**.

It may let visitors choose a project type, language, styling and capabilities, then show the corresponding dependency/file summary. It must:

- Use the current generator's actual wizard options and conditional rules.
- Be driven by structured data, not duplicated hard-coded UI fragments.
- Show how selected and unselected choices affect the resulting architecture.
- Keep project type, language, styling and code-quality options consistent with the wizard.
- Reflect conditional shadcn and template questions correctly.
- Be labelled as a preview; it is not a live terminal session.
- Never report that a package was installed, a project was generated or a build passed in the visitor's browser.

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
