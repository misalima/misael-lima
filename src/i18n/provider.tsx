"use client"

import { createContext, useContext, useEffect, useMemo } from "react"
import type { Locale } from "@/i18n/config"
import { htmlLang } from "@/i18n/routing"
import { ui, type UiCopy } from "@/i18n/copy"

interface LocaleContextValue {
  locale: Locale
  t: UiCopy
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  useEffect(() => {
    document.documentElement.lang = htmlLang(locale)
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      t: ui(locale),
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error("useLocale must be used within LocaleProvider")
  return context
}
