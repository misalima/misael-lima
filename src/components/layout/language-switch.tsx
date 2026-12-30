"use client"

import { usePathname, useRouter } from "next/navigation"
import { IconBrazilFlag, IconUsFlag } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { useLocale } from "@/i18n/provider"
import type { Locale } from "@/i18n/config"
import { switchLocalePath } from "@/i18n/routing"

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, t } = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const go = (target: Locale) => {
    if (target === locale) return
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : ""
    router.push(switchLocalePath(pathname, hash, target))
  }

  return (
    <div
      className={cn("inline-flex rounded-md border border-line p-0.5 text-sm", className)}
      role="group"
      aria-label={t.language}
    >
      <LangButton
        current={locale}
        value="en"
        onSelect={go}
        label="EN"
        hint={t.switchToEnglish}
        flag={<IconUsFlag className="h-2.5 w-[15px] text-current" />}
      />
      <LangButton
        current={locale}
        value="pt"
        onSelect={go}
        label="PT"
        hint={t.switchToPortuguese}
        flag={<IconBrazilFlag className="h-2.5 w-[15px] text-current" />}
      />
    </div>
  )
}

function LangButton({
  current,
  value,
  onSelect,
  label,
  hint,
  flag,
}: {
  current: Locale
  value: Locale
  onSelect: (locale: Locale) => void
  label: string
  hint: string
  flag: React.ReactNode
}) {
  const active = current === value
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={active}
      aria-label={hint}
      className={cn(
        "group/lang relative inline-flex min-h-11 min-w-[3.25rem] items-center justify-center gap-1.5 rounded-[5px] px-2.5 py-2 transition-colors duration-200 ease-[var(--ease-out-soft)] cursor-pointer",
        active ? "bg-accent/15 text-accent-strong" : "text-mute hover:text-ink",
      )}
    >
      <span className={active ? "text-accent-strong" : "text-faint group-hover/lang:text-mute"}>{flag}</span>
      <span aria-hidden="true">{label}</span>
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-[calc(100%+0.45rem)] z-50 w-max -translate-x-1/2 translate-y-1 border border-line bg-panel px-2.5 py-1.5 text-xs font-normal normal-case tracking-normal text-mute opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-200 ease-[var(--ease-out-soft)] group-hover/lang:translate-y-0 group-hover/lang:opacity-100 group-focus-visible/lang:translate-y-0 group-focus-visible/lang:opacity-100"
      >
        {hint}
      </span>
    </button>
  )
}
