"use client"

import Link from "next/link"
import { useLocale } from "@/i18n/provider"
import { localizedPath } from "@/i18n/routing"

export default function NotFound() {
  const { locale, t } = useLocale()

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <h1 className="text-4xl text-ink">{t.notFoundTitle}</h1>
      <p className="mt-3 max-w-md text-mute">{t.notFoundBody}</p>
      <Link
        href={localizedPath(locale, "/")}
        className="mt-8 text-sm text-mute underline decoration-line underline-offset-4 hover:text-ink"
      >
        {t.backHome}
      </Link>
    </div>
  )
}
