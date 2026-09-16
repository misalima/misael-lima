"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { samePageHash, scrollPageTo, scrollToSection } from "@/lib/scroll-to-section"

function navigationType() {
  const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  return entry?.type ?? "navigate"
}

export function ScrollSetup() {
  const pathname = usePathname()
  const firstPass = useRef(true)

  useEffect(() => {
    history.scrollRestoration = "manual"
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const path = event.composedPath()
      const anchor = path.find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement)
      if (!anchor || (anchor.target && anchor.target !== "_self")) return

      const href = anchor.getAttribute("href")
      if (!href) return
      const id = samePageHash(href, window.location.pathname)
      if (!id || !document.getElementById(id)) return

      event.preventDefault()
      if (window.location.hash.slice(1) !== id) {
        history.pushState(null, "", `#${id}`)
      }
      scrollToSection(id)
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const isFirst = firstPass.current
    firstPass.current = false

    if (hash) {
      let cancelled = false
      const go = () => {
        if (!cancelled && document.getElementById(hash)) scrollToSection(hash, "auto")
      }
      // Wait for layout: fonts/images can shift section offsets after the first paint.
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(go)
      })
      if (document.readyState === "complete") {
        go()
      } else {
        window.addEventListener("load", go, { once: true })
      }
      return () => {
        cancelled = true
        window.cancelAnimationFrame(frame)
        window.removeEventListener("load", go)
      }
    }

    if (isFirst && navigationType() === "reload") {
      window.scrollTo(0, 0)
      return
    }

    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const onPopState = () => {
      const id = window.location.hash.slice(1)
      if (id) {
        scrollToSection(id)
        return
      }
      scrollPageTo(0)
    }

    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  return null
}
