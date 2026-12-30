# rnsh-astro

Rohan Singh's site, built with Astro and Tailwind CSS.

```bash
pnpm install
pnpm dev
```

## Pages

| URL                | File                              | Content comes from                                                                                          |
| ------------------ | --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`                | `src/pages/index.astro`           | tagline, projects and writing                                                                               |
| `/writing`         | `src/pages/writing/index.astro`   | `src/content/writing/`                                                                                      |
| `/writing/<slug>`  | `src/pages/writing/[slug].astro`  | one file in `src/content/writing/`                                                                          |
| `/projects/<slug>` | `src/pages/projects/[slug].astro` | one file in `src/content/design/`                                                                           |
| `/about`           | `src/pages/about.astro`           | `src/data/career.ts`                                                                                        |
| `/lab`             | `src/pages/lab.astro`             | Experiments from `src/components/lab/`, Code from `src/data/projects.ts`, Design from `src/content/design/` |

Name and contact links live in `src/data/site.ts`.
Set `draft: true` in a post or design file to keep it off the site.

## Design

- There is no navbar; the footer is only the dinosaur game (`src/components/Dino.astro`). The homepage links to About and Lab with buttons and to the rest from section headings; other pages start with an arrow home or back to their list, and the sound and theme switches.
- `.link` in `src/styles/global.css` draws the highlighter hover for plain text links.
- `src/components/ui/`: the pixel kit. `Button` (primary for the one main action, secondary, ghost for navigation), `Tag` (gray, blue, red, orange, green) and the sound and theme switches. Styles are under "Pixel kit" in `global.css`, all on a 2px step.
- All text is one size, set once on `body` in `src/styles/global.css`.
- `src/styles/global.css`: colours, type and all motion. Page changes use the browser's own view transitions; browsers without them just load the page.
- `src/components/Pixel.astro`: the pixel objects, drawn as text, with colours in `src/lib/pixels.ts`.
- `src/components/PixelFall.astro`: the pixel line at the top of the homepage and its falling grains. They land on whatever is above the element marked `data-floor`.
- `src/lib/sound.ts`: every sound, made in code. On unless the visitor turns it off with the speaker button.
- `public/share.png`: the picture shown when a link to the site is shared.
- `src/lib/stage.ts`: the shared canvas loop and pointer tracking for lab pieces.
