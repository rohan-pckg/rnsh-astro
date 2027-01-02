import { createRequire } from "node:module"
import { readFileSync } from "node:fs"
import { Resvg } from "@resvg/resvg-js"
import satori from "satori"

const require = createRequire(import.meta.url)
const font = (weight: 400 | 500) => ({
  name: "Geist",
  weight,
  data: readFileSync(
    require.resolve(
      `@fontsource/geist/files/geist-latin-${weight}-normal.woff2`
    )
  ),
})
const fonts = [font(400), font(500)]

type Node = { type: string; props: Record<string, unknown> }
const box = (style: object, ...children: (Node | string)[]): Node => ({
  type: "div",
  props: {
    style: { display: "flex", boxSizing: "border-box", ...style },
    children,
  },
})

const LINE = "2px solid #dedede"
const ACCENT = "#1f5eff"
const square = (size: number, color: string) =>
  box({ width: size, height: size, background: color })

/** The picture shown when a link is shared: a panel, as on the site. */
export async function sharePicture({
  label,
  title,
  text,
  left,
  right = "",
}: {
  label: string
  title?: string
  text: string
  left: string
  right?: string
}) {
  const svg = await satori(
    box(
      {
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "52px 64px",
        background: "#fafafa",
        color: "#171717",
        fontSize: 34,
        letterSpacing: "-0.02em",
      },
      box(
        {
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 18,
          height: 72,
          padding: "0 26px",
          border: LINE,
          borderBottom: "none",
          background: "#f0f0f0",
          fontWeight: 500,
        },
        square(17, ACCENT),
        label
      ),
      box(
        { flexDirection: "column", flexGrow: 1, border: LINE },
        box(
          {
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "space-between",
            padding: "48px 56px 40px",
          },
          box(
            {
              alignItems: "center",
              justifyContent: "center",
              gap: 11,
              width: 76,
              height: 76,
              background: ACCENT,
            },
            square(15, "#fff"),
            square(15, "#fff")
          ),
          box(
            { flexDirection: "column", gap: 10 },
            ...(title
              ? [
                  box(
                    { fontSize: 52, fontWeight: 500, lineHeight: 1.15 },
                    title
                  ),
                ]
              : []),
            box({ color: "#525252", lineHeight: 1.4 }, text)
          )
        ),
        box(
          {
            justifyContent: "space-between",
            padding: "20px 56px",
            borderTop: "2px solid #ececec",
            color: "#6f6f6f",
          },
          box({}, left),
          box({}, right)
        )
      )
    ) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts }
  )
  const png = new Resvg(svg).render().asPng()
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  })
}
