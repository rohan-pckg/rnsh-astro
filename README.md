# rnsh-astro

Rohan Singh's site, built with Astro and Tailwind CSS.

```bash
pnpm install
pnpm dev
```

## Pages

| URL                | File                              | Content comes from                                                                                       |
| ------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `/`                | `src/pages/index.astro`           | text in the page, projects and writing                                                                   |
| `/writing`         | `src/pages/writing/index.astro`   | `src/content/writing/`                                                                                   |
| `/writing/<slug>`  | `src/pages/writing/[slug].astro`  | one file in `src/content/writing/`                                                                       |
| `/projects/<slug>` | `src/pages/projects/[slug].astro` | one file in `src/content/design/` or `src/content/code/`                                                 |
| `/lab`             | `src/pages/lab.astro`             | Experiments from `src/components/lab/`, Code from `src/content/code/`, Design from `src/content/design/` |

Name and contact links live in `src/data/site.ts`.
Set `draft: true` in a post or design file to keep it off the site.

## Design

- One column (`.frame` in `src/styles/global.css`) of panels: a hairline border in the page's own shade, sharp corners, a caption strip along the bottom and a tab naming it (`.label`). Text on the page itself lines up with the panel edges. No navbar, no footer.
- `src/lib/fluid.ts`: in any `[data-fluid]` list, one highlight glides to the item under the pointer. Hovers take 80ms, slides 160ms, anything bigger 240ms (`--fast`, `--moderate`, `--slow`). Inspired by fluidfunctionalism.com.
- All text is one size, set once on `body`. Headings start in ink and trail off into gray. Blue (`--color-accent`) is the only accent.
- All motion is at the end of `global.css`: pages and the theme change with the browser's own view transitions, and sections settle in as they are scrolled to. Browsers without them just skip it, and so does anyone who prefers less motion.
- `src/lib/motion.ts`: `smoothly`, for fading between two states of a page.
- `src/components/Face.astro`: the square face on the homepage, which blinks and follows the pointer. `public/icon.svg` is the same face for the browser tab.
- `src/components/Section.astro`: a homepage panel and its tab, which links to the full list; phones get a "See all" button below as well. `src/components/EntryList.astro`: lists of links. `src/components/ProjectList.astro`: projects with their pictures.
- `src/components/TableOfContents.astro`: marks beside posts and projects on wide screens, opening into a list of their headings. Left out when there are fewer than two.
- `src/components/ui/`: `Button` (primary for the one main action, secondary, ghost), `Icon` (solid) and the sound and theme switches.
- `src/components/dev/Settings.astro`: a popup for trying out colours, borders, corners and spacing, opened with the sliders icon at the top right. Only under `pnpm dev`; the built site leaves it out. Its choices stay in the browser until they are written into `global.css`. `src/lib/settings.ts` holds its starting values, which should match that file.
- `src/lib/sound.ts`: the lab's sounds, made in code. On unless the visitor turns them off.
- `src/lib/stage.ts`: the shared canvas loop and pointer tracking for lab pieces.
- `src/lib/share.ts`: draws the picture shown when a link is shared, one per page, at build time.
- `src/components/Menu.astro`: the Ctrl+K menu. New posts and projects join it by themselves.
- `src/lib/zoom.ts`: pictures in an article open large when clicked.
- `src/lib/rehype-images.mjs`: gives pictures in posts their size and smaller copies. Sizes are kept in `src/data/image-sizes.json`, which fills itself in when a new picture is added; commit it with the post.
