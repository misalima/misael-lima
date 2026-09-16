"use client"

import { useLocale } from "@/i18n/provider"

export function SkipLink() {
  const { t } = useLocale()
  return (
    <a className="skip-link" href="#main">
      {t.skip}
    </a>
  )
}
