# Landing page asset manifest

**Revision:** 15 December 2026  
**Source of truth:** [design.md](./design.md) and [scroll-motion-choreography.md](./scroll-motion-choreography.md)

The landing page uses a selective image system. Four free Pexels photographs support three sections. The images are atmospheric layers, never a replacement for actual product content. All source pages below expose a Pexels “Free” / “Free to use” photo license.

## Approved image map

| Section | File | Source and creator | Purpose and crop | Delivery |
|---|---|---|---|---|
| The work before the work | \`work-before-work.webp\` | [Map and Paper Sheets — Lezgin Epik](https://www.pexels.com/photo/map-and-paper-sheets-5476052/) | Wide planning/paper atmosphere behind the manual setup timeline. Anchor the crop toward the right; mask toward the text side. | Pexels CDN live URL approved; local optimized copy preferred. |
| Two approaches — conventional | \`two-approaches-manual.webp\` | [Notebook Beside the Iphone on Table — picjumbo.com](https://www.pexels.com/photo/notebook-beside-the-iphone-on-table-196644/) | Wireframe notebook and phone convey hand-built/manual planning. Crop to keep the wireframe dominant. | Pexels CDN live URL approved; local optimized copy preferred. |
| Two approaches — structured | \`two-approaches-structured.webp\` | [Gray Concrete Building Exterior With Geometric Design — Vlado Paunovic](https://www.pexels.com/photo/gray-concrete-building-exterior-with-geometric-design-3038740/) | Geometric facade communicates a coherent system. Use a wide crop; grayscale/soft warm grade can align with Ink & Brass. | Pexels CDN live URL approved; local optimized copy preferred. |
| What shapes the output | \`output-modular-model.webp\` | [Close Up Shot of a Miniature Building — Steph](https://www.pexels.com/photo/close-up-shot-of-a-miniature-building-13727724/) | Architectural model/grid detail supports the output-map metaphor. Place away from labels and code. | Pexels CDN live URL approved; local optimized copy preferred. |

## Direct free image URLs

The following are direct Pexels CDN image URLs from the selected photo pages. They may be used as live sources when a binary image cannot be transferred into the repository.

| File | Live URL |
|---|---|
| \`work-before-work.webp\` | https://images.pexels.com/photos/5476052/pexels-photo-5476052.jpeg?auto=compress&cs=tinysrgb&w=1800 |
| \`two-approaches-manual.webp\` | https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1600 |
| \`two-approaches-structured.webp\` | https://images.pexels.com/photos/3038740/pexels-photo-3038740.jpeg?auto=compress&cs=tinysrgb&w=1600 |
| \`output-modular-model.webp\` | https://images.pexels.com/photos/13727724/pexels-photo-13727724.jpeg?auto=compress&cs=tinysrgb&w=1600 |

## License and use notes

- Pexels states that its photos can be used for personal and commercial projects, including websites and apps, without mandatory attribution. Attribution is appreciated.
- Photos may be modified. Do not imply endorsement by a depicted person/brand and do not redistribute unmodified photos as stock assets.
- License: https://www.pexels.com/license/
- Help center: https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-for-a-commercial-project
- Each source page should remain linked from this manifest even if the asset is self-hosted later.

## Delivery and optimization

Preferred production delivery:
1. Download the original from the photo's Pexels page.
2. Store the optimized image under \`public/images/sections/\`.
3. Preserve the original source URL and creator in this manifest.
4. Produce AVIF/WebP variants sized for the rendered crop, not just a huge full-resolution download.
5. Set explicit aspect ratio/dimensions to avoid layout shift.
6. Lazy-load below-the-fold images and use async decoding.
7. Keep a CSS background gradient/pattern fallback in case the image request fails.
8. Use decorative empty alt text and \`aria-hidden="true"\`; all meaningful labels remain in HTML.

Live CDN use is an approved implementation fallback, not the preferred long-term storage strategy. Do not use random mirrors, generated URL IDs or unverified image hosts. If a live URL fails at runtime, replace it with a downloaded local file or choose another verified Pexels source. No broken or blank image region may ship.

## Image placement rules

- Use exactly these four photo roles. Do not add stock images to the hero, npm strip, Behind the generator, Real configurations, UI primitives, CLI recording, Validated output, Final CTA or footer.
- Hero terminal remains unobstructed.
- All decorative images remain pointer-inert, below text and diagrams, and covered by theme-aware contrast masks.
- Avoid repeating the same photo across sections.
- Desktop and mobile crops must be checked at 1440, 1280, 1024, 768, 390 and 360px.
- The structured facade may use a restrained grayscale/warm treatment; do not introduce a new accent color from the photograph.
- If the photograph fights the content, reduce opacity or remove it. The image must never be more important than the product story.
