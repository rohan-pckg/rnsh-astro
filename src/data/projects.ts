/** Code projects, shown in the Code tab on /projects. */
export type Project = {
  title: string
  summary: string
  /** Two or three words for lists. */
  kind: string
  href: string
}

export const projects: Project[] = [
  {
    title: "Grain",
    summary:
      "An image editor that gives modern photos retro looks like ASCII, CRT, VHS and halftone.",
    kind: "Image editor",
    href: "https://grain-five-kappa.vercel.app/",
  },
  {
    title: "Psychexcel",
    summary:
      "A learning platform for A-level Psychology with courses, tuition and mentoring.",
    kind: "Learning platform",
    href: "https://psychexcel.com",
  },
  {
    title: "Eline",
    summary:
      "A group chat app with rooms and saved messages, built with Elixir and Phoenix.",
    kind: "Group chat",
    href: "https://github.com/rohan-pckg/E_line",
  },
  {
    title: "Portfolio",
    summary: "My portfolio, built with Astro and Tailwind CSS.",
    kind: "This site",
    href: "https://github.com/rohan-pckg/rnsh-astro",
  },
]
