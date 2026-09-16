"use client"

import { useLocale } from "@/i18n/provider"
import { scrollToSection } from "@/lib/scroll-to-section"

export function SkipLink() {
  const { t } = useLocale()

  return (
    <a
      className="skip-link"
      href="#main"
      onClick={(event) => {
        event.preventDefault()
        const main = document.getElementById("main")
        if (!main) return
        if (!main.hasAttribute("tabindex")) main.tabIndex = -1
        main.focus({ preventScroll: true })
        if (window.location.hash.slice(1) !== "main") {
          history.pushState(null, "", "#main")
        }
        scrollToSection("main", "auto")
      }}
    >
      {t.skip}
    </a>
  )
}
