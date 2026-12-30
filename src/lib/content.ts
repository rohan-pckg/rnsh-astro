import { getCollection } from "astro:content"

const newestFirst = (
  a: { data: { date: Date } },
  b: { data: { date: Date } }
) => b.data.date.valueOf() - a.data.date.valueOf()

export const getWriting = async () =>
  (await getCollection("writing", (post) => !post.data.draft)).sort(newestFirst)

export const getDesigns = async () =>
  (await getCollection("design", (item) => !item.data.draft)).sort(newestFirst)

export const getCode = async () =>
  (await getCollection("code", (item) => !item.data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  )

/** The entry below this one in its list, for the end of a page. */
export const nextAfter = (
  entries: { id: string; data: { title: string } }[],
  index: number,
  folder: string
) => {
  const next = entries[index + 1]
  return next && { title: next.data.title, href: `${folder}/${next.id}` }
}

/** Asks Cloudinary for a compressed copy at the given width. */
export const sized = (url: string, width: number) =>
  url.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`)

/** For lists, where the day is noise: "Nov 2026". */
export const formatMonth = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
