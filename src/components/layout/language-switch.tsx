"use client"

import { cn } from "@/lib/utils"
import { useLocale } from "@/i18n/provider"
import type { Locale } from "@/i18n/config"

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      className={cn("inline-flex rounded-md border border-line p-0.5 text-sm", className)}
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
        "min-h-11 min-w-11 rounded-[5px] px-3 py-2 transition-colors duration-200 ease-[var(--ease-out-soft)] cursor-pointer",
        active ? "bg-accent/15 text-accent-strong" : "text-mute hover:text-ink",
      )}
    >
      {children}
    </button>
  )
}
