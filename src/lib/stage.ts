type Frame = {
  context: CanvasRenderingContext2D
  width: number
  height: number
  /** Seconds since the last frame; 0 when motion is off. */
  dt: number
  ink: string
  accent: string
}

const still = matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Runs a line drawing on a canvas. `draw` returns true while something is
 * still moving; after that the canvas sleeps until `wake` is called.
 */
export function stage(
  canvas: HTMLCanvasElement,
  draw: (frame: Frame) => boolean
) {
  const context = canvas.getContext("2d")!
  let request = 0
  let last = 0

  function paint(dt: number) {
    const scale = devicePixelRatio
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    const dark = document.documentElement.dataset.theme === "dark"
    context.setTransform(scale, 0, 0, scale, 0, 0)
    context.clearRect(0, 0, width, height)
    context.lineWidth = 1
    return draw({
      context,
      width,
      height,
      dt,
      ink: getComputedStyle(canvas).color,
      accent: dark ? "#ff7033" : "#f2560d",
    })
  }
  function frame(now: number) {
    const dt = Math.max(0, Math.min(0.032, (now - last) / 1000))
    last = now
    request = paint(dt) ? requestAnimationFrame(frame) : 0
  }
  function wake() {
    if (still) paint(0)
    else if (!request) {
      last = performance.now()
      request = requestAnimationFrame(frame)
    }
  }

  new ResizeObserver(() => {
    canvas.width = Math.round(canvas.clientWidth * devicePixelRatio)
    canvas.height = Math.round(canvas.clientHeight * devicePixelRatio)
    paint(0)
    wake()
  }).observe(canvas)
  new MutationObserver(wake).observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  })
  return wake
}

/** Calls back with each move of the pointer: where from and where to. */
export function strokes(
  element: Element,
  stroke: (from: DOMPoint, to: DOMPoint) => void
) {
  let last: DOMPoint | undefined
  const follow = (event: Event) => {
    const { clientX, clientY } = event as PointerEvent
    const box = element.getBoundingClientRect()
    const to = new DOMPoint(clientX - box.left, clientY - box.top)
    stroke(event.type === "pointerdown" ? to : (last ?? to), to)
    last = to
  }
  const leave = () => (last = undefined)
  element.addEventListener("pointerdown", follow)
  element.addEventListener("pointermove", follow)
  element.addEventListener("pointerleave", leave)
  element.addEventListener("pointercancel", leave)
}
