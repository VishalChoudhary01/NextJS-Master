<div align="center">

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo/logo-horizontal-dark.svg">
    <img src="./public/brand/logo/logo-horizontal-light.svg" alt="NextJS Master" width="300">
  </picture>
</p>

<p>
  <a href="nextjs-master-setup.vercel.app">Landing page</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/VishalChoudhary01/NextJS-Master-Setup">GitHub repository</a>
  &nbsp;·&nbsp;
  <a href="https://www.npmjs.com/package/nextjs-master-setup">npm package</a>
</p>

[![npm version](https://img.shields.io/npm/v/nextjs-master-setup?style=flat-square&label=npm)](https://www.npmjs.com/package/nextjs-master-setup)

### Build the Next.js project you actually need.

Choose your project shape, stack and capabilities before generation. NextJS Master creates a focused foundation around those decisions instead of asking you to remove a large collection of tools you never wanted.

```bash
npx nextjs-master-setup@latest my-project
```

**Decide first. Generate second. Validate before you build.**

</div>

---

## About the project

**NextJS Master** is an adaptive Next.js project generator. Its published CLI, `nextjs-master-setup`, guides developers through project configuration and conditionally generates the matching dependencies, files, integrations and application structure.

The generator is designed around one principle: a capability should be included because the project needs it, not simply because a starter template happens to ship it.

This repository contains the product's landing-page application, its interactive product walkthrough, brand assets and design documentation. The generator itself is distributed separately through npm.

| Resource | Destination |
|---|---|
| Product website | [nextjs-master.dev](https://nextjs-master.dev) |
| Source repository | [VishalChoudhary01/NextJS-Master](https://github.com/VishalChoudhary01/NextJS-Master) |
| Published CLI | [nextjs-master-setup on npm](https://www.npmjs.com/package/nextjs-master-setup) |

## Contents

- [What the generator does](#what-the-generator-does)
- [Supported configuration](#supported-configuration)
- [Get started with the CLI](#get-started-with-the-cli)
- [Repository technology](#repository-technology)
- [Repository structure](#repository-structure)
- [Landing-page architecture](#landing-page-architecture)
- [Motion and animation system](#motion-and-animation-system)
- [Brand identity](#brand-identity)
- [Design tokens](#design-tokens)
- [Run the landing page locally](#run-the-landing-page-locally)
- [Design documentation](#design-documentation)
- [Contributing](#contributing)

## What the generator does

Starting a Next.js application is straightforward. The setup work around it is what grows: choosing a styling path, selecting state and server-state tools, wiring providers, deciding which UI primitives belong, and shaping the routes or sections.

NextJS Master turns those choices into a conditional generation flow:

```text
Project requirements
        ↓
Resolve the selected stack
        ↓
Generate matching files and configuration
        ↓
Wire selected integrations
        ↓
Validate the generated project
        ↓
Start building
```

A selected capability contributes its required dependencies and integration files. An unselected capability should not leave its unused package or feature-specific architecture behind.

### Project types

| Project | Structure choices |
|---|---|
| Landing page | Select sections such as Hero, Features, Testimonials, Pricing, FAQ and CTA |
| Website | Select pages such as About, Contact, Projects and Blog |
| Dashboard | Select features such as Overview, Users, Settings, Products and Orders |

### Why conditional generation matters

A marketing page may not need a global state library. A dashboard may need Redux Toolkit or server-state caching. An application may choose Motion without smooth scrolling, or a theme system without either.

The generator keeps these decisions independent wherever the supported configuration allows it. It also handles conditional relationships—for example, the React Hook Form resolver is included when both React Hook Form and Zod are selected.

## Supported configuration

The current interactive walkthrough and generator configuration cover these areas:

| Area | Available choices |
|---|---|
| Project | Landing page, website, dashboard |
| Language | JavaScript, TypeScript |
| Package manager | npm, pnpm, Yarn, Bun |
| Styling | Tailwind CSS v4, Global CSS |
| Code quality | ESLint, Biome, none |
| Foundation | React Compiler, Motion, Lenis, light/dark/system theme |
| Client state | Redux Toolkit, Zustand, either, both or neither |
| Server state | TanStack React Query |
| Forms and validation | React Hook Form, Zod |
| Icons | React Icons, Lucide React, either or both |
| Class utilities | clsx, tailwind-merge |
| UI | Optional shadcn/ui setup with selected primitives |
| Navigation | Optional shared Navbar |
| Application structure | Selected landing sections, website pages or dashboard features |

### shadcn/ui primitives

The supported shadcn/ui path requires Tailwind CSS v4. The available primitive selections are:

- Button
- Card
- Input
- Label
- Separator
- Skeleton

The generated component extension follows the selected language: JavaScript projects use JavaScript extensions, and TypeScript projects use TypeScript extensions.

### Example configurations

**Minimal landing page**

```text
Landing page
JavaScript or TypeScript
Global CSS
ESLint
Navbar
Hero
```

**Animated marketing site**

```text
Landing page
TypeScript
Tailwind CSS v4
Motion
Lenis
Theme
Navbar
Selected landing sections
```

**Dashboard with state and server data**

```text
Dashboard
TypeScript
Tailwind CSS v4
Redux Toolkit
TanStack React Query
Theme
Selected dashboard features
```

These are configuration examples, not fixed presets. The generated output follows the selections made in the CLI.

## Get started with the CLI

Use the published package through npx:

```bash
npx nextjs-master-setup@latest my-project
```

Follow the interactive prompts to choose the project type, language, package manager, styling, code-quality tooling, optional capabilities and application structure.

After successful generation, move into the project and start its development server. The CLI prepares the selected dependencies during generation. For an npm project:

```bash
cd my-project
npm run dev
```

Run `npm install` later when you need to restore dependencies (for example, after removing `node_modules`).

The CLI also supports pnpm, Yarn and Bun as package-manager choices. Use the commands and scripts generated for the selected project.

### Requirements

- A compatible Node.js runtime and the package manager you select.
- Network access to retrieve the published CLI and selected dependencies.
- Use the current package documentation for exact runtime requirements and supported release details: [nextjs-master-setup on npm](https://www.npmjs.com/package/nextjs-master-setup).

This repository does not declare a minimum Node.js version for the separately published CLI, so no minimum version is stated here.

## Repository technology

The repository is the NextJS Master landing-page application. Its root package is private and separate from the public CLI package.

| Layer | Technology | Purpose |
|---|---|---|
| App framework | Next.js 16.3.3 | App Router, routes, metadata and rendering |
| UI runtime | React 19.2.8 | Component architecture |
| Styling | Tailwind CSS 4.3.3 | Utility styling and theme-token integration |
| Animation | Motion 13.1.1 | Entrance, interaction, scroll and SVG motion |
| Smooth scrolling | Lenis 1.3.26 | Scroll behavior integration |
| Theme | Project theme provider in `src/lib/theme/`; `next-themes` 0.4.6 is also a declared dependency | Light, dark and system theme support |
| State | Redux Toolkit 2.12.0 and React Redux 9.3.0 | Shared application state |
| Icons | AnimateIcons, Lucide React, React Icons | Interface and animated iconography |
| Fonts | Instrument Sans, IBM Plex Mono | Product typography and technical text |
| Quality tooling | ESLint 9 | Repository linting |

The landing page uses these installed dependencies directly. They are not a promise that every generated application receives the same dependency set; the CLI adds optional integrations according to the project configuration.

## Repository structure

The tree below shows the main application boundaries and the most important areas. It intentionally omits individual implementation files that do not help explain the architecture.

```text
.
├── docs/
│   └── design/
│       ├── asset-manifest.md
│       ├── brand-identity.md
│       ├── design.md
│       └── scroll-motion-choreography.md
├── public/
│   ├── brand/
│   │   ├── artwork/
│   │   ├── icons/
│   │   └── logo/
│   ├── images/
│   │   └── capabilites/
│   ├── video/
│   ├── manifest.json
│   └── theme-bootstrap.js
└── src/
    ├── app/
    │   ├── api/
    │   │   └── npm-stats/
    │   ├── icons/
    │   ├── og/
    │   ├── globals.css
    │   ├── layout.js
    │   ├── page.js
    │   └── providers.js
    ├── components/
    │   ├── common/
    │   └── shared/
    ├── config/
    ├── data/
    │   └── cli-preview/
    ├── features/
    │   └── ui/
    ├── lib/
    │   ├── lenis/
    │   ├── motion/
    │   ├── npm/
    │   └── theme/
    ├── sections/
    │   ├── capabilities/
    │   ├── comparison/
    │   ├── conditional-generation/
    │   ├── final-cta/
    │   ├── footer/
    │   ├── header/
    │   ├── hero/
    │   ├── npm-activity/
    │   ├── problem/
    │   ├── project-examples/
    │   ├── proof/
    │   ├── reliability/
    │   ├── shadcn/
    │   ├── validation/
    │   ├── what-shapes-output/
    │   └── workflow/
    └── store/
```

### Directory responsibilities

| Path | Responsibility |
|---|---|
| `src/app/` | App Router entry points, root layout, metadata, global styles and route handlers |
| `src/components/common/` | Reusable interface primitives such as buttons and containers |
| `src/components/shared/` | Shared brand, logo, intro loader, theme, video and section components |
| `src/config/` | Site identity, metadata and canonical product links |
| `src/data/` | Structured data, including the browser-based CLI walkthrough schema and output derivation |
| `src/features/` | Feature-oriented UI state modules |
| `src/lib/` | Shared motion presets, Lenis setup, npm utilities and theme infrastructure |
| `src/sections/` | Landing-page sections grouped by product story and visual responsibility |
| `src/store/` | Redux store setup, provider, hooks and reducers |
| `public/brand/` | Transparent logos, favicons, app icons and original visual artwork |
| `public/images/` and `public/video/` | Section imagery, walkthrough imagery and the recorded CLI demonstration |
| `docs/design/` | Product design specification, brand rules, asset register and motion choreography |

The `src/data/cli-preview/` files describe the interactive browser walkthrough. The walkthrough communicates the generator's prompt and output model; it is not the published CLI process executing inside the browser.

## Landing-page architecture

The landing page is assembled as a sequence of focused sections rather than one large page component. `src/app/page.js` is the route entry, `src/sections/index.js` organizes section exports, and the individual section directories own their presentation and supporting components.

### Application shell

The root layout in `src/app/layout.js` provides the shared application frame:

- Instrument Sans and IBM Plex Mono font variables.
- Metadata, Open Graph, Twitter and icon declarations.
- Theme provider and application providers.
- Brand intro provider.
- Service-worker registration and structured data.
- The main content landmark.

### Shared components

Shared components are used where behavior or identity needs to remain consistent across the page:

- `Logo` and `BrandGradientText` provide the responsive brand lockup and brass text highlight.
- `BrandIntroProvider` coordinates the opening logo transition.
- `SectionEyebrow` provides a reusable section label pattern.
- `ThemeToggle` and the theme provider manage theme selection.
- `CliVideo` provides the recorded CLI player and chapter navigation.
- Common Button and Container components keep core interface behavior consistent.

### Section organization

The sections follow the product story: introduce the generator, explain the work it replaces, show how configuration changes output, demonstrate capabilities, present the recorded CLI flow, explain validation and close with the package CTA and footer.

Each section should keep its content, visual treatment and motion logic close to the section that owns it. Shared behavior belongs in shared components or library utilities rather than being copied between unrelated sections.

## Motion and animation system

The landing page uses **Motion for React**, imported from `motion/react`. Motion is used to clarify hierarchy, demonstrate a process or provide feedback—not to make every element move.

The motion library code is organized under `src/lib/motion/`, while section-specific choreography stays near the section implementation.

### Brand introduction and logo transfer

`src/components/shared/brand-intro-provider.js` owns the opening brand transition:

1. The brand logo appears at the center of the viewport.
2. The provider measures the opening logo and the real header logo target.
3. Motion transfers the opening logo to the header position using the measured offset and scale.
4. The curtain moves away to reveal the landing page beneath it.

The actual header logo is coordinated with the travelling mark to avoid showing two competing logos. Users who prefer reduced motion bypass the animated introduction and receive the page directly.

### Hero and terminal walkthrough

The hero treats the copy and terminal as separate visual beats. The terminal preview uses a structured sequence to demonstrate the CLI's prompt, choice and output flow.

Its animation uses Motion values and reveal effects for typed command text, selection movement and grouped output. The layout reserves space for terminal content so text playback does not continually resize the surrounding composition.

The terminal is a product walkthrough, not a live invocation of the npm package. The recorded CLI video later on the page is the separate, real-session demonstration.

### Scroll-aware sections and layout

Different sections use different motion patterns according to their content:

| Pattern | Where it is useful |
|---|---|
| Viewport-triggered reveal | Headings, grouped content, supporting artwork and one-time section entrances |
| Scroll-linked transform | Bounded artwork movement tied to a section's scroll progress |
| Sticky narrative | A persistent visual rail or image stage while the related explanation moves through the reading area |
| SVG path / perimeter reveal | Visible connectors, markers and restrained frame details |
| Crossfade | Switching between related visual chapters without changing the reading structure |
| Still editorial layout | Sections where typography, real output or evidence should remain the focus |

The workflow section uses `useScroll`, `useTransform` and `useSpring` for a bounded artwork translation. The capability story uses viewport and scroll state to coordinate the active chapter and its visual. These effects are tied to the content, not applied as a blanket page-wide parallax layer.

### Recorded CLI video

`src/components/shared/cli-video.js` uses one native video element. Chapter navigation seeks the actual recording, while playback-time updates keep the active chapter label synchronized with the video.

The player retains native controls. The decorative frame light pauses when the player is outside the viewport and is removed for reduced-motion users; it does not draw over the video pixels.

### CTA and footer

The final CTA uses Motion for its command panel, staged copy feedback and restrained architectural artwork. The terminal and video frames use a low-profile radial perimeter light rather than a bright overlay across their content.

The footer has a coordinated, one-time entrance for its brand, navigation, architectural linework and bottom metadata. It settles into a static layout after the reveal.

### Motion implementation principles

- Import Motion APIs from `motion/react`; do not mix in legacy Framer Motion imports.
- Use `useInView` for discrete viewport-triggered behavior.
- Use `useScroll`, `useTransform` and `useSpring` for bounded scroll-linked values where they help explain the layout.
- Keep scroll-driven animation in Motion values instead of forcing React state updates on every scroll frame.
- Prefer transforms, opacity and SVG drawing over layout-changing animation.
- Respect `useReducedMotion` and the user's system preference. Content and controls must remain available without animation.
- Pause decorative loops when their visual is not in view.
- Avoid unnecessary perpetual motion, excessive parallax and transition effects without a clear purpose.

The motion specification documents useful timing guidance: micro feedback is generally 140–200ms, content reveals 360–480ms, and larger scene reveals 520–680ms. Individual components may use different timings where their interaction requires it.

## Brand identity

The approved identity is **Stepped Brass N — Modular Engineering Foundations**.

The symbol is a distinctive stepped, modular N built from a broad diagonal ribbon and separated vertical elements. Its secondary segmented stroke is intentionally thinner than the main vertical strokes, with a small open gap that keeps the pieces visually distinct. Keep the silhouette intact; do not replace it with a generic hexagon, cube, shield or terminal icon.

The logo lockup keeps the N as a standalone symbol, followed by the complete **NextJS Master** wordmark on one horizontal line. The symbol and wordmark are shared between the header, footer, intro loader and exported SVG assets.

### Architectural Ink & Brass

The visual language combines warm paper, architectural ink, carbon-dark surfaces and restrained brass accents.

- **Light theme:** warm ivory surfaces, ink text, antique brass and deep brass emphasis.
- **Dark theme:** carbon/ink surfaces, paper text, luminous brass and warm brass emphasis.
- **Typography:** Instrument Sans for product and interface text; IBM Plex Mono for terminal output, commands, labels and code.
- **Geometry:** compact corners and fine borders; the token radius system ranges from 2px to 8px.
- **Artwork:** original stepped logo assets and section-specific architectural SVG illustrations.

The brass gradient is reserved for selected wordmark and heading emphasis. It is not a reason to tint every heading, border or surface.

### Brand asset locations

- `src/components/shared/logo.js` — theme-aware shared logo component.
- `src/components/shared/brand-gradient-text.js` — reusable brass-gradient text.
- `public/brand/logo/` — horizontal lockups and symbol variants.
- `public/brand/icons/` — light/dark favicon and app-icon variants.
- `public/brand/artwork/` — original section artwork and textures.

The SVG logo assets have transparent backgrounds. Their light and dark variants should be used on the corresponding theme surfaces.

## Design tokens

The design system is defined in `src/app/globals.css` using root-level CSS custom properties and Tailwind CSS v4's `@theme inline` mapping. Prefer semantic utilities over repeating raw colors in component markup.

### Core semantic colors

| Token role | Light | Dark |
|---|---|---|
| Background | `#FAF8F3` | `#14130F` |
| Foreground | `#191A1D` | `#F2F0E9` |
| Surface | `#F1EEE6` | `#1C1B17` |
| Raised surface | `#FFFFFF` | `#25231D` |
| Muted text | `#5C5E60` | `#B6B1A4` |
| Border | `#D8D1C4` | `#49453B` |
| Strong border | `#BDB3A2` | `#625C4E` |
| Input | `#D8D1C4` | `#49453B` |
| Focus ring | `#765300` | `#EBC45D` |
| Primary brass | `#765300` | `#EBC45D` |
| Secondary brass | `#A17A27` | `#C39A43` |
| Verified status | `#386A49` | `#9CC6A3` |
| Destructive | `#B54736` | `#E18A78` |

### Gradient and button tokens

| Token | Light | Dark |
|---|---|---|
| Brand gradient start | `#765300` | `#EBC45D` |
| Brand gradient end | `#A17A27` | `#C39A43` |
| Solid button gradient | `#765300 → #806018 → #89651D` | `#C99A3D → #EBC45D → #F1D27C` |
| Solid button border | `#765300` | `#D9B45E` |
| Solid button text | `#FFFDFA` | `#14130F` |
| Outline surface | `#FFFDFA` | `#201E18` |
| Outline border | `#B9A36C` | `#71613D` |

Button wash and shadow values are also defined as semantic custom properties in `globals.css`. Use the existing button component and tokens instead of rebuilding button treatments independently.

### Typography and radius

| Token | Value |
|---|---|
| Sans font | Instrument Sans |
| Monospace font | IBM Plex Mono |
| Section heading size | `clamp(1.75rem, 3.05vw, 2.75rem)` |
| Section heading line height | `1.08` |
| Section heading letter spacing | `-0.05em` |
| `radius-xs` | `2px` |
| `radius-sm` | `3px` |
| `radius-md` | `4px` |
| `radius-lg` | `6px` |
| `radius-xl` | `8px` |

### Using tokens in components

Tailwind CSS v4 exposes semantic colors through the theme mapping. Prefer classes such as:

```jsx
<section className="bg-background text-foreground">
  <div className="border border-border bg-surface">
    <h2 className="text-brand-primary">Section title</h2>
  </div>
</section>
```

Use the semantic token that describes the role, not a one-off hex value copied from another component. The Tailwind spacing scale and responsive utilities are used for layout spacing; the root stylesheet does not define a separate bespoke spacing-token table.

## Run the landing page locally

This section is for developing the website in this repository, not for running the published CLI.

### 1. Clone the repository

```bash
git clone https://github.com/VishalChoudhary01/NextJS-Master.git
cd NextJS-Master
```

### 2. Install dependencies

The repository includes an npm lockfile:

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Script |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint across the repository |

The root package is private and is used to develop and build the landing page. It is not the published `nextjs-master-setup` CLI package.

## Design documentation

The repository's design documentation is maintained under `docs/design/`:

| Document | What it covers |
|---|---|
| [Landing page design specification](./docs/design/design.md) | Section order, page composition, responsive direction, visual decisions and implementation requirements |
| [Brand identity](./docs/design/brand-identity.md) | Stepped Brass N symbol, wordmark, approved colors, typography and logo asset map |
| [Scroll motion choreography](./docs/design/scroll-motion-choreography.md) | Motion principles, section-by-section behavior, scroll interaction, timing and reduced-motion requirements |
| [Asset manifest](./docs/design/asset-manifest.md) | Original artwork, image sources, visual patterns and usage constraints |

These documents describe the design direction and its implementation checks. When documenting runtime behavior, prefer the current source code if an older design note differs from the shipped implementation.

## Contributing

Keep contributions aligned with the existing architecture and visual system.

1. Inspect the owning section and its shared components before changing behavior.
2. Preserve existing interactions, responsive behavior, keyboard access and reduced-motion support.
3. Prefer semantic Tailwind tokens and existing shared components over duplicate styles.
4. Keep section-specific behavior close to its section; move genuinely shared behavior into shared components or library utilities.
5. Run the relevant checks before opening a pull request.

For landing-page changes, review the related design specification and motion choreography before implementation.

## Links

- **Website:** [nextjs-master.dev](nextjs-master-setup.vercel.app)
- **GitHub:** [VishalChoudhary01/NextJS-Master](https://github.com/VishalChoudhary01/NextJS-Master-Setup)
- **CLI package:** [nextjs-master-setup](https://www.npmjs.com/package/nextjs-master-setup)

<div align="center">

**Choose the stack. Generate the architecture. Start building.**

<sub>NextJS Master · Stepped Brass N · Modular Engineering Foundations</sub>

</div>
