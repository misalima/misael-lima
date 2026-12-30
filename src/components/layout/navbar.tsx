"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState, type MouseEvent } from "react"
import { SiteMark } from "@/components/layout/site-mark"
import { IconClose, IconMenu } from "@/components/ui/icons"
import { LanguageSwitch } from "@/components/layout/language-switch"
import { cn } from "@/lib/utils"
import { hashFromHref, scrollToSection } from "@/lib/scroll-to-section"
import { useLocale } from "@/i18n/provider"
import { localizedPath, stripLocalePrefix } from "@/i18n/routing"

const NAV = [
  { hash: "work", page: "/work" },
  { hash: "experience" },
  { hash: "education" },
  { hash: "writing" },
  { hash: "about" },
  { hash: "contact" },
] as const

function hrefFor(hash: string, page: string | undefined, barePath: string, locale: "en" | "pt") {
  if (barePath === "/") return `#${hash}`
  if (page) return localizedPath(locale, page)
  return `${localizedPath(locale, "/")}#${hash}`
}

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }

    const ids = NAV.map((item) => item.hash)

    const update = () => {
      if (window.scrollY < 96) {
        setActive((current) => (current === null ? current : null))
        return
      }

      const marker = window.innerHeight * 0.32
      const nodes = ids
        .map((id) => document.getElementById(id))
        .filter((node): node is HTMLElement => Boolean(node))
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)

      let next: string | null = null
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= marker) next = node.id
      }

      setActive((current) => (current === next ? current : next))
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [enabled])

  return active
}

export function Navbar() {
  const pathname = usePathname()
  const { locale, t } = useLocale()
  const { pathname: barePath } = stripLocalePrefix(pathname)
  const onHome = barePath === "/"
  const section = useActiveSection(onHome)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const titleId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  const routeActive = barePath.startsWith("/work") ? "work" : null
  const activeHash = onHome ? section : routeActive
  const labels: Record<string, string> = {
    work: t.work,
    experience: t.experience,
    education: t.education,
    writing: t.writing,
    about: t.about,
    contact: t.contact,
  }

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = hashFromHref(href)
    if (!id || !onHome || !document.getElementById(id)) return
    event.preventDefault()
    setOpen(false)
    if (window.location.hash.slice(1) !== id) {
      history.pushState(null, "", `#${id}`)
    }
    scrollToSection(id)
  }

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    const main = document.getElementById("main")
    const footer = document.querySelector("footer")

    if (!open) {
      document.body.style.overflow = ""
      main?.removeAttribute("inert")
      footer?.removeAttribute("inert")
      return
    }

    previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = "hidden"
    main?.setAttribute("inert", "")
    footer?.setAttribute("inert", "")

    const dialog = dialogRef.current
    const focusables = dialog?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
    focusables?.[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        return
      }
      if (event.key !== "Tab" || !dialog || !focusables?.length) return

      const items = [...focusables]
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      main?.removeAttribute("inert")
      footer?.removeAttribute("inert")
      window.removeEventListener("keydown", onKeyDown)
      const restore = previouslyFocused.current ?? menuButtonRef.current
      restore?.focus()
    }
  }, [open])

  return (
    <header className="site-header sticky top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease-out-soft)]",
          scrolled || open ? "border-line bg-canvas/95 backdrop-blur-md" : "border-transparent bg-canvas",
        )}
      >
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <SiteMark />
            <span className="hidden h-4 w-px shrink-0 bg-line sm:block" aria-hidden="true" />
            <p className="hidden min-w-0 truncate text-sm text-mute sm:block" title={t.availability}>
              {t.availability}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-6">
            <nav aria-label={t.navAria} className="hidden md:block">
              <ul className="flex items-center gap-5">
                {NAV.map((item) => {
                  const href = hrefFor(item.hash, "page" in item ? item.page : undefined, barePath, locale)
                  const isActive = activeHash === item.hash
                  return (
                    <li key={item.hash}>
                      {href.startsWith("#") ? (
                        <a
                          href={href}
                          onClick={(event) => goToSection(event, href)}
                          data-section-nav="true"
                          className={cn(
                            "text-sm transition-colors duration-200",
                            isActive ? "text-accent-strong" : "text-mute hover:text-ink",
                          )}
                        >
                          {labels[item.hash]}
                        </a>
                      ) : (
                        <Link
                          href={href}
                          className={cn(
                            "text-sm transition-colors duration-200",
                            isActive ? "text-accent-strong" : "text-mute hover:text-ink",
                          )}
                        >
                          {labels[item.hash]}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
            <LanguageSwitch />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <IconClose /> : <IconMenu />}
              <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          ref={dialogRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-canvas px-5 py-8 md:hidden"
        >
          <p id={titleId} className="sr-only">
            {t.siteNav}
          </p>
          <ul className="space-y-1">
            {NAV.map((item) => {
              const href = hrefFor(item.hash, "page" in item ? item.page : undefined, barePath, locale)
              const isActive = activeHash === item.hash
              return (
                <li key={item.hash}>
                  {href.startsWith("#") ? (
                    <a
                      href={href}
                      data-section-nav="true"
                      className={cn("block py-3 text-3xl", isActive ? "text-accent-strong" : "text-mute")}
                      onClick={(event) => goToSection(event, href)}
                    >
                      {labels[item.hash]}
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className={cn("block py-3 text-3xl", isActive ? "text-accent-strong" : "text-mute")}
                      onClick={() => setOpen(false)}
                    >
                      {labels[item.hash]}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </header>
  )
}
