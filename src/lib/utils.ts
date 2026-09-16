export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ")
}

export function formatCategory(value: string) {
  return value
    .toLowerCase()
    .replace(/\bai\b/g, "AI")
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
