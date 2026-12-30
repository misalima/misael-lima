import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config"

/** Locales that appear as a URL prefix. Default (en) has no prefix. */
export const PREFIXED_LOCALES = ["pt"] as const

export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`
}

/** Build a locale-aware path. `path` should start with `/` (use `/` for home). */
export function localizedPath(locale: Locale, path = "/"): string {
  const normalized = !path || path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`
  const prefix = localePrefix(locale)
  if (normalized === "/") return prefix || "/"
  return `${prefix}${normalized}`
}

export function absoluteLocalizedUrl(siteUrl: string, locale: Locale, path = "/"): string {
  const localized = localizedPath(locale, path)
  return new URL(localized, siteUrl).toString()
}

export function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0]
  if (isLocale(segment) && segment !== DEFAULT_LOCALE) return segment
  return DEFAULT_LOCALE
}

/** Strip a locale prefix and return the unprefixed pathname (always starts with `/`). */
export function stripLocalePrefix(pathname: string): { locale: Locale; pathname: string } {
  const parts = pathname.split("/").filter(Boolean)
  const maybeLocale = parts[0]
  if (isLocale(maybeLocale)) {
    const rest = parts.slice(1)
    const bare = rest.length === 0 ? "/" : `/${rest.join("/")}`
    return { locale: maybeLocale, pathname: bare }
  }
  return { locale: DEFAULT_LOCALE, pathname: pathname || "/" }
}

/** Map current pathname to the equivalent path in another locale. */
export function switchLocalePath(pathname: string, hash: string, target: Locale): string {
  const { pathname: bare } = stripLocalePrefix(pathname)
  const next = localizedPath(target, bare === "" ? "/" : bare)
  return hash ? `${next}#${hash}` : next
}

export function hreflangAlternates(siteUrl: string, path = "/") {
  const bare = path === "" ? "/" : path
  return {
    en: absoluteLocalizedUrl(siteUrl, "en", bare),
    "pt-BR": absoluteLocalizedUrl(siteUrl, "pt", bare),
    "x-default": absoluteLocalizedUrl(siteUrl, "en", bare),
  }
}

export function ogLocale(locale: Locale): string {
  return locale === "pt" ? "pt_BR" : "en_US"
}

export function htmlLang(locale: Locale): string {
  return locale === "pt" ? "pt-BR" : "en"
}
