export const LOCALES = ["en", "pt"] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "en"
export const STORAGE_KEY = "misael-locale"

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "pt"
}

export function detectLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (isLocale(stored)) return stored
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  return languages.some((language) => language.toLowerCase().startsWith("pt")) ? "pt" : "en"
}
