"use client"

import { useEffect } from "react"
import { prefersReducedMotion } from "@/lib/utils"

export function HashScroller() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const target = document.getElementById(hash)
    if (!target) return
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" })
  }, [])

  return null
}
