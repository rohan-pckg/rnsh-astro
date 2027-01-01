const still = matchMedia("(prefers-reduced-motion: reduce)")

/** Fades from how the page looks now to how it looks after the change. */
export function smoothly(change: () => void) {
  if (still.matches || !document.startViewTransition) change()
  else document.startViewTransition(change)
}
