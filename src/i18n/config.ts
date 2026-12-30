export const LOCALES = ["en", "pt"] as const

export type Locale = (typeof LOCALES)[number]

/** English is the default locale and lives at the URL root (no prefix). */
export const DEFAULT_LOCALE: Locale = "en"

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "pt"
}
