import type { APIRoute, GetStaticPaths } from "astro"
import { site } from "@/data/site"
import { formatMonth, getCode, getDesigns, getWriting } from "@/lib/content"
import { sharePicture } from "@/lib/share"

/** One for every page, at the page's own path. */
export const getStaticPaths = (async () => {
  const picture = (
    path: string,
    label: string,
    title: string,
    text: string,
    right?: string
  ) => ({ params: { path }, props: { label, title, text, right } })

  return [
    picture("lab", site.name, "Lab", "Experiments, code and design."),
    picture("writing", site.name, "Writing", "Blog posts and short notes."),
    ...(await getWriting()).map(({ id, data }) =>
      picture(
        `writing/${id}`,
        "Writing",
        data.title,
        data.description,
        formatMonth(data.date)
      )
    ),
    ...[...(await getDesigns()), ...(await getCode())].map(
      ({ id, collection, data }) =>
        picture(
          `projects/${id}`,
          collection === "code" ? "Code" : "Design",
          data.title,
          data.summary,
          data.kind
        )
    ),
  ]
}) satisfies GetStaticPaths

export const GET: APIRoute = ({ props }) =>
  sharePicture({
    label: props.label,
    title: props.title,
    text: props.text,
    left: site.name,
    right: props.right,
  })
