// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import { rehypeImages } from "./src/lib/rehype-images.mjs"

// https://astro.build/config
export default defineConfig({
  site: "https://rnsh-cc.vercel.app",
  vite: {
    plugins: [tailwindcss()],
    // Draws the share pictures; it is a native module.
    ssr: { external: ["@resvg/resvg-js"] },
  },
  markdown: {
    rehypePlugins: [rehypeImages],
    shikiConfig: {
      themes: {
        light: "min-light",
        dark: "github-dark",
      },
      defaultColor: false,
      wrap: false,
    },
  },
  // Old addresses from before the restructure.
  redirects: {
    "/blogs": "/writing",
    "/contact": "/#contact",
    "/about": "/",
    "/projects": "/lab#code",
    "/gallery": "/lab",
    "/sketchbook": "/lab",
    "/doodle-lab": "/lab",
    "/design": "/lab#design",
    "/design/[slug]": "/projects/[slug]",
  },
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true },
  integrations: [mdx()],
})
