import { prefersReducedMotion } from "@/lib/utils"

const HEADER_GAP = 20
const MAX_DURATION = 450

let frame = 0
let cancelled = false

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function stopScroll() {
  cancelled = true
  if (frame) {
    window.cancelAnimationFrame(frame)
    frame = 0
  }
}

function bindInterrupt() {
  const cancel = () => stopScroll()
  window.addEventListener("wheel", cancel, { passive: true, once: true })
  window.addEventListener("touchstart", cancel, { passive: true, once: true })
  window.addEventListener("keydown", cancel, { once: true })
}

function animateScroll(to: number) {
  stopScroll()
  cancelled = false

  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const destination = Math.min(Math.max(0, to), max)
  const from = window.scrollY
  const distance = destination - from
  if (Math.abs(distance) < 1) return

  const duration = Math.min(MAX_DURATION, Math.max(160, Math.abs(distance) * 0.35))
  const start = performance.now()
  bindInterrupt()

  const step = (now: number) => {
    if (cancelled) {
      frame = 0
      return
    }
    const t = Math.min(1, (now - start) / duration)
    window.scrollTo({ top: from + distance * easeOutCubic(t), behavior: "auto" })
    if (t < 1) {
      frame = window.requestAnimationFrame(step)
      return
    }
    frame = 0
  }

  frame = window.requestAnimationFrame(step)
}

export function scrollPageTo(top: number, behavior?: ScrollBehavior) {
  const nextBehavior = behavior ?? (prefersReducedMotion() ? "auto" : "smooth")
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const next = Math.min(Math.max(0, top), max)

  if (nextBehavior === "auto") {
    stopScroll()
    window.scrollTo({ top: next, behavior: "auto" })
    return
  }

  animateScroll(next)
}

export function scrollToSection(id: string, behavior?: ScrollBehavior) {
  const section = document.getElementById(id)
  if (!section) return

  const header = document.querySelector("header.site-header")
  const headerHeight = header instanceof HTMLElement ? header.getBoundingClientRect().height : 64
  const target = id === "main" ? section : (section.querySelector("h1, h2, h3") ?? section)
  const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - HEADER_GAP
  scrollPageTo(Math.max(0, top), behavior)
}

export function hashFromHref(href: string) {
  const index = href.indexOf("#")
  if (index === -1) return null
  const id = href.slice(index + 1)
  return id || null
}

export function samePageHash(href: string, pathname: string) {
  if (href.startsWith("#")) return hashFromHref(href)
  try {
    const url = new URL(href, window.location.origin)
    if (url.origin !== window.location.origin) return null
    if (url.pathname !== pathname) return null
    return hashFromHref(url.hash)
  } catch {
    return null
  }
}
