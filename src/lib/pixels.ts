/** Pixel drawings are rows of text, one character per pixel; "." is empty. */
export const colors: Record<string, string> = {
  o: "#e08a2c",
  r: "#ee3b1f",
  b: "#1a4fd0",
  l: "#7ea2ff",
  n: "#12265f",
  g: "#3f9b57",
  y: "#ffc233",
  t: "#f0c89a",
  w: "#f7f3ea",
  s: "#a9a9a4",
  k: "#161615",
  /** Whatever colour the text around it has. */
  x: "currentColor",
}

/** Neighbouring pixels of one colour, joined into a single wide one. */
export const runs = (rows: string[]) =>
  rows.flatMap((row, y) =>
    [...row.matchAll(/([^.])\1*/g)].map((match) => ({
      pixel: match[1],
      x: match.index,
      y,
      width: match[0].length,
    }))
  )
