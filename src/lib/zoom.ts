import { smoothly } from "@/lib/motion"

/** Pictures in an article grow to fill the window, and shrink back. */
const dialog = document.querySelector<HTMLDialogElement>(".zoom")!
const large = dialog.querySelector("img")!
let small: HTMLImageElement | undefined
let busy = false

const name = (image: HTMLImageElement, on: boolean) =>
  (image.style.viewTransitionName = on ? "zoom" : "")

async function open(image: HTMLImageElement) {
  if (busy) return
  busy = true
  small = image
  // The copy already on the page shows at once; the sharp one follows.
  large.removeAttribute("srcset")
  large.src = image.currentSrc || image.src
  large.alt = image.alt
  large.width = Number(image.getAttribute("width"))
  large.height = Number(image.getAttribute("height"))
  dialog.style.setProperty("--ratio", `${large.width / large.height}`)
  name(image, true)
  await smoothly(() => {
    name(image, false)
    image.style.visibility = "hidden"
    dialog.showModal()
    name(large, true)
  })
  name(large, false)
  if (image.srcset) large.srcset = image.srcset
  busy = false
}

async function close() {
  if (busy || !small) return
  busy = true
  const image = small
  name(large, true)
  await smoothly(() => {
    name(large, false)
    dialog.close()
    image.style.visibility = ""
    name(image, true)
  })
  name(image, false)
  busy = false
}

// On phones a picture is already as wide as the screen.
if (matchMedia("(width >= 46rem)").matches)
  for (const image of document.querySelectorAll<HTMLImageElement>(
    ".prose img"
  )) {
    // Nothing more to see in the small ones.
    if (Number(image.getAttribute("width")) < 900) continue
    const button = document.createElement("button")
    button.type = "button"
    button.className = "zoomable"
    button.title = "Enlarge"
    image.replaceWith(button)
    button.append(image)
    button.addEventListener("click", () => open(image))
  }

dialog.addEventListener("click", close)
dialog.addEventListener("cancel", (event) => {
  event.preventDefault()
  close()
})
// However it was closed, the picture goes back to its place.
dialog.addEventListener("close", () => {
  if (small) small.style.visibility = ""
})
