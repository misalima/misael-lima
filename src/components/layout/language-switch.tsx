"use client"

import { cn } from "@/lib/utils"
import { useLocale } from "@/i18n/provider"
import type { Locale } from "@/i18n/config"

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      className={cn("inline-flex border border-line text-sm", className)}
      role="group"
      aria-label={t.language}
    >
      <LangButton current={locale} value="en" onSelect={setLocale}>
        EN
      </LangButton>
      <LangButton current={locale} value="pt" onSelect={setLocale}>
        PT
      </LangButton>
    </div>
  )
}

function LangButton({
  current,
  value,
  onSelect,
  children,
}: {
  current: Locale
  value: Locale
  onSelect: (locale: Locale) => void
  children: React.ReactNode
}) {
  const active = current === value
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={active}
      className={cn(
        "min-w-9 px-2 py-1 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary",
        active ? "bg-ink text-canvas" : "text-mute hover:text-ink",
      )}
    >
      {children}
    </button>
  )
}
