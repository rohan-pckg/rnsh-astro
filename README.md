# rnsh-astro

Rohan Singh's site, built with Astro and Tailwind CSS.

```bash
pnpm install
pnpm dev
```

## Pages

| URL                | File                              | Content comes from                                       |
| ------------------ | --------------------------------- | -------------------------------------------------------- |
| `/`                | `src/pages/index.astro`           | text in the page, projects and writing                   |
| `/writing`         | `src/pages/writing/index.astro`   | `src/content/writing/`                                   |
| `/writing/<slug>`  | `src/pages/writing/[slug].astro`  | one file in `src/content/writing/`                       |
| `/projects/<slug>` | `src/pages/projects/[slug].astro` | one file in `src/content/design/` or `src/content/code/` |
| `/about`           | `src/pages/about.astro`           | text in the page, contact links from `src/data/site.ts`  |
| `/work`            | `src/pages/work.astro`            | `src/content/code/` and `src/content/design/`            |
| `/lab`             | `src/pages/lab.astro`             | `src/components/lab/`                                    |

Name and contact links live in `src/data/site.ts`.
Set `draft: true` in a post or design file to keep it off the site.

## Design

- `src/styles/global.css`: colours, type, layout and all motion. Everything hangs on one ruled 1280px column (`.frame`) with thin lines between sections and no rounded corners.
- `src/components/Header.astro` and `Footer.astro` are on every page; their links come from `pages` in `src/data/site.ts`.
- `src/components/SideNav.astro`: the list beside long pages that marks the section being read.
- `src/components/Rows.astro`: ruled lists, for posts, contacts and facts.
- `src/components/Art.astro`: one drawing per project, picked by its file name. A new design project needs one here for the homepage.
- `src/components/ui/`: `Button` (primary for the one main action, secondary, text), `Icon` and small controls.
- `src/lib/sound.ts`: the lab's sounds, made in code. On unless the visitor turns them off.
- `src/lib/stage.ts`: the shared canvas loop and pointer tracking for lab pieces.
- `public/share.png`: the picture shown when a link to the site is shared.
