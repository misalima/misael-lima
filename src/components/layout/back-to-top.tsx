"use client"

import { useEffect, useState } from "react"
import { IconArrowUp } from "@/components/ui/icons"
import { useLocale } from "@/i18n/provider"
import { scrollPageTo } from "@/lib/scroll-to-section"
import { cn } from "@/lib/utils"

const SHOW_AFTER = 480

export function BackToTop() {
  const { t } = useLocale()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <button
      type="button"
      aria-label={t.backToTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => {
        if (window.location.hash) {
          history.replaceState(null, "", window.location.pathname + window.location.search)
        }
        scrollPageTo(0)
      }}
      className={cn(
        "fixed right-4 bottom-4 z-40 inline-flex size-11 cursor-pointer items-center justify-center border border-line bg-canvas text-mute transition-[opacity,color,border-color,transform] duration-200 ease-[var(--ease-out-soft)] sm:right-6 sm:bottom-6",
        "hover:border-accent hover:text-accent-strong focus-visible:border-accent focus-visible:text-accent-strong",
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <IconArrowUp />
    </button>
  )
}
