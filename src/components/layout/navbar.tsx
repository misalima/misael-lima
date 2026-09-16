"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useState } from "react"
import { FaBars, FaXmark } from "react-icons/fa6"
import { LanguageSwitch } from "@/components/layout/language-switch"
import { cn } from "@/lib/utils"
import { useLocale } from "@/i18n/provider"

const NAV = [
  { hash: "work", page: "/work" },
  { hash: "about", page: "/about" },
  { hash: "writing" },
  { hash: "contact" },
] as const

function hrefFor(hash: string, page: string | undefined, pathname: string) {
  if (pathname === "/") return `#${hash}`
  return page ?? `/#${hash}`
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
  const { t } = useLocale()
  const onHome = pathname === "/"
  const section = useActiveSection(onHome)
  const [open, setOpen] = useState(false)
  const titleId = useId()

  const routeActive =
    pathname.startsWith("/work") ? "work" : pathname.startsWith("/about") ? "about" : null
  const activeHash = onHome ? section : routeActive
  const labels: Record<string, string> = {
    work: t.work,
    about: t.about,
    writing: t.writing,
    contact: t.contact,
  }

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    if (open) window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="border-b border-line bg-canvas">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="font-logo shrink-0 text-[1.35rem] leading-none tracking-[-0.03em] text-ink sm:text-[1.55rem]"
            >
              Misael Lima
            </Link>
            <span className="hidden h-4 w-px shrink-0 bg-line sm:block" aria-hidden="true" />
            <p className="hidden truncate text-sm text-mute sm:block">{t.availability}</p>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <nav aria-label={t.navAria} className="hidden md:block">
              <ul className="flex items-center gap-5">
                {NAV.map((item) => {
                  const href = hrefFor(item.hash, "page" in item ? item.page : undefined, pathname)
                  const isActive = activeHash === item.hash
                  return (
                    <li key={item.hash}>
                      <Link
                        href={href}
                        className={cn(
                          "text-sm transition-colors",
                          isActive ? "text-ink" : "text-mute hover:text-ink",
                        )}
                      >
                        {labels[item.hash]}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <LanguageSwitch />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <FaXmark size={18} /> : <FaBars size={18} />}
              <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-x-0 top-14 bottom-0 z-40 bg-canvas px-5 py-8 md:hidden"
        >
          <p id={titleId} className="sr-only">
            {t.siteNav}
          </p>
          <p className="mb-8 text-sm text-mute">{t.availability}</p>
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.hash}>
                <Link
                  href={hrefFor(item.hash, "page" in item ? item.page : undefined, pathname)}
                  className="block py-3 text-3xl text-ink"
                  onClick={() => setOpen(false)}
                >
                  {labels[item.hash]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <LanguageSwitch />
          </div>
        </div>
      ) : null}
    </header>
  )
}
