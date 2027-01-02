const still = matchMedia("(prefers-reduced-motion: reduce)")

/**
 * Fades from how the page looks now to how it looks after the change.
 * Settles once that is done.
 */
export async function smoothly(change: () => void) {
  if (still.matches || !document.startViewTransition) change()
  else await document.startViewTransition(change).finished
}
