/**
 * Moves a list's highlight to an item. When it was hidden it appears in place
 * rather than flying over.
 */
export function glide(list: HTMLElement, item: HTMLElement, hidden: boolean) {
  const from = list.getBoundingClientRect()
  const to = item.getBoundingClientRect()
  list.toggleAttribute("data-still", hidden)
  list.style.setProperty("--x", `${to.left - from.left}px`)
  list.style.setProperty("--y", `${to.top - from.top}px`)
  list.style.setProperty("--w", `${to.width}px`)
  list.style.setProperty("--h", `${to.height}px`)
  if (hidden) {
    void list.offsetWidth
    list.removeAttribute("data-still")
  }
  list.toggleAttribute("data-over", true)
}

/**
 * One highlight per list that glides to the item under the pointer, instead
 * of each item lighting up by itself. Drawn by `[data-fluid]::before`.
 */
for (const list of document.querySelectorAll<HTMLElement>('[data-fluid=""]')) {
  const items = [...list.querySelectorAll<HTMLElement>("a, button")]
  let current: HTMLElement | undefined

  /** How far a point is from an item; 0 inside it. */
  const distance = (item: HTMLElement, x: number, y: number) => {
    const box = item.getBoundingClientRect()
    return Math.hypot(
      Math.max(box.left - x, 0, x - box.right),
      Math.max(box.top - y, 0, y - box.bottom)
    )
  }

  list.addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
    if (pointerType !== "mouse") return
    const nearest = items.reduce((best, item) =>
      distance(item, clientX, clientY) < distance(best, clientX, clientY)
        ? item
        : best
    )
    if (nearest === current) return
    glide(list, nearest, !current)
    current = nearest
  })
  list.addEventListener("pointerleave", () => {
    current = undefined
    list.removeAttribute("data-over")
  })
}
