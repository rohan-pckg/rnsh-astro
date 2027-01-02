import { readFileSync, writeFileSync } from "node:fs"
import { imageMetadata } from "astro/assets/utils"

/**
 * Gives every picture in a post its size, so the text never jumps while it
 * loads, and offers smaller copies of the ones on Cloudinary.
 */

const CLOUDINARY =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:[a-z]+_[^/]*\/)?(.+)$/
/** As wide as the column: 2x on phones, 1x and 2x on desktop, and enlarged. */
const WIDTHS = [660, 990, 1320, 1920]

/**
 * Sizes already looked up. Kept in the repo so a build never depends on the
 * network; a new picture is measured once and added.
 */
const KNOWN = "src/data/image-sizes.json"
/** @type {Record<string, [width: number, height: number]>} */
const known = JSON.parse(readFileSync(KNOWN, "utf8"))

/** @param {string} src @returns {Promise<[number, number] | undefined>} */
async function sizeOf(src) {
  if (known[src]) return known[src]
  try {
    const cloudinary = CLOUDINARY.exec(src)
    let size
    if (cloudinary) {
      const [, base, file] = cloudinary
      const response = await fetch(`${base}fl_getinfo/${file}`, {
        signal: AbortSignal.timeout(15_000),
      })
      size = (await response.json()).input
    } else if (src.startsWith("/"))
      size = await imageMetadata(readFileSync(`public${src}`), src)
    else return
    known[src] = [size.width, size.height]
    writeFileSync(KNOWN, JSON.stringify(known, null, 2) + "\n")
    return known[src]
  } catch {
    // The picture still shows, only without its space kept.
    console.warn(`No size for ${src}`)
  }
}

/** @param {any} node @returns {any[]} */
const images = (node) =>
  node.tagName === "img" ? [node] : (node.children ?? []).flatMap(images)

export function rehypeImages() {
  /** @param {any} tree */
  return async (tree) => {
    await Promise.all(
      images(tree).map(async ({ properties }, i) => {
        const size = await sizeOf(properties.src)
        // The first is usually in view straight away.
        properties.loading = i === 0 ? "eager" : "lazy"
        properties.decoding = "async"
        if (!size) return
        const [full, height] = size
        properties.width = full
        properties.height = height

        const cloudinary = CLOUDINARY.exec(properties.src)
        if (!cloudinary) return
        const [, base, file] = cloudinary
        /** @param {number} width */
        const copy = (width) =>
          `${base}f_auto,q_auto,c_limit,w_${width}/${file}`
        const widths = WIDTHS.filter((width) => width < full)
        widths.push(Math.min(full, 1920))
        properties.src = copy(Math.min(full, 1320))
        properties.srcset = [...new Set(widths)]
          .map((width) => `${copy(width)} ${width}w`)
          .join(", ")
        properties.sizes = `(width >= 46rem) ${Math.min(662, full)}px, calc(100vw - 62px)`
      })
    )
  }
}
