import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

/** Every blog post and note. Listed on /writing, opened at /writing/<file name>. */
const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
  }),
})

/** Design case studies. Listed on /lab#design, opened at /projects/<file name>. */
const design = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/design" }),
  schema: z.object({
    title: z.string(),
    /** Two or three words for lists. */
    kind: z.string(),
    summary: z.string(),
    thumbnail: z.string(),
    date: z.date(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { writing, design }
