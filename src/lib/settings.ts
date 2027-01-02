type Theme = "light" | "dark"
type Shade = Record<Theme, string>

export interface Settings {
  accent: string
  page: Shade
  panel: Shade
  text: Shade
  line: Shade
  /** Pixels; 0 is no border. */
  border: number
  rowLines: boolean
  /** Pixels on a panel; smaller things get less. 0 is sharp. */
  corners: number
  smooth: boolean
  /** Percent of the text colour in tinted surfaces. */
  tint: number
  textSize: number
  gap: number
  padding: number
  width: number
}

/** What `global.css` does by itself. */
export const defaults: Settings = {
  accent: "#1f5eff",
  page: { light: "#fafafa", dark: "#171717" },
  panel: { light: "#fafafa", dark: "#171717" },
  text: { light: "#171717", dark: "#f5f5f5" },
  line: { light: "#dedede", dark: "#2a2a2a" },
  border: 1,
  rowLines: false,
  corners: 0,
  smooth: true,
  tint: 4,
  textSize: 15,
  gap: 28,
  padding: 20,
  width: 736,
}

/** White or near-black, whichever reads better on the colour. */
function readableOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return light > 0.3 ? "#21201c" : "#fff"
}

const both = ({ light, dark }: Shade) => `light-dark(${light}, ${dark})`

/** Only what was changed, so later changes to the defaults still show. */
export const changes = (settings: Settings) =>
  Object.fromEntries(
    Object.entries(settings).filter(
      ([key, value]) =>
        JSON.stringify(value) !==
        JSON.stringify(defaults[key as keyof Settings])
    )
  )

/** CSS for the settings that differ from the defaults. */
export function toCss(settings: Settings) {
  const changed = (key: keyof Settings) =>
    JSON.stringify(settings[key]) !== JSON.stringify(defaults[key])
  const frame: string[] = []
  const rules: string[] = []

  if (changed("accent")) {
    const { accent } = settings
    frame.push(
      `--color-accent-fill: ${accent}`,
      `--color-accent: light-dark(${accent}, color-mix(in oklab, ${accent}, white 30%))`,
      `--color-on-accent: ${readableOn(accent)}`
    )
  }
  if (changed("page")) {
    frame.push(`--color-desk: ${both(settings.page)}`)
    rules.push(`body { background: ${both(settings.page)}; }`)
  }
  if (changed("panel")) frame.push(`--color-sheet: ${both(settings.panel)}`)
  if (changed("text"))
    frame.push(
      `--color-ink: ${both(settings.text)}`,
      "--color-muted: color-mix(in oklab, var(--color-ink) 75%, var(--color-sheet))",
      "--color-faint: color-mix(in oklab, var(--color-ink) 68%, var(--color-sheet))",
      "color: var(--color-ink)"
    )
  if (changed("tint"))
    frame.push(
      `--color-tint: color-mix(in srgb, var(--color-ink) ${settings.tint}%, transparent)`,
      `--color-tint-strong: color-mix(in srgb, var(--color-ink) ${settings.tint * 1.75}%, transparent)`
    )
  if (settings.corners) {
    const smooth = settings.smooth && CSS.supports("corner-shape", "squircle")
    // The smooth curve reads tighter than a circle, so it gets a larger radius.
    const radius = (share: number) =>
      `${Math.round(settings.corners * share * (smooth ? 1.5 : 1))}px`
    rules.push(
      `.panel { border-radius: ${radius(1)}; }`,
      `.section > .panel { border-top-left-radius: 0; }`,
      `.panel:not(:has(.rows)) { overflow: hidden; }`,
      `.face-eye { rx: ${Math.min(2, settings.corners * 0.1)}px; }`,
      `.label { border-radius: ${radius(0.5)} ${radius(0.5)} 0 0; }`,
      `.frame :is(.prose :is(img, pre, blockquote), .preview, .toc-card, .menu, .zoom > img) { border-radius: ${radius(0.6)}; }`,
      `.frame :is(.btn, .row, .face), .frame .tabs::after, .frame [data-fluid]::before { border-radius: ${radius(0.4)}; }`
    )
    if (smooth)
      rules.push(
        ".frame *, .frame *::before, .frame *::after { corner-shape: squircle; }"
      )
  }
  if (changed("textSize")) frame.push(`font-size: ${settings.textSize}px`)
  if (changed("width")) frame.push(`--width: ${settings.width}px`)
  if (changed("padding")) {
    frame.push(`--pad: ${settings.padding}px`)
    rules.push(`.body { padding-block: ${settings.padding - 4}px; }`)
  }
  if (changed("gap"))
    rules.push(`.section + .section { margin-top: ${settings.gap}px; }`)

  const line = both(settings.line)
  if (changed("border")) frame.push(`--line-width: ${settings.border}px`)
  if (changed("line"))
    frame.push(
      `--color-line: ${line}`,
      "--color-line-soft: color-mix(in srgb, var(--color-line) 50%, var(--color-sheet))"
    )
  if (settings.rowLines)
    rules.push(
      `.rows > li + li::before { content: ""; position: absolute; inset: 0 10px auto; height: ${settings.border || 1}px; background: ${line}; }`
    )

  if (frame.length)
    rules.unshift(`.frame {\n${frame.map((x) => `  ${x};`).join("\n")}\n}`)
  return rules.join("\n")
}
