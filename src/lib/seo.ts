import { SITE } from "@/config/site"
import type { Locale } from "@/i18n/config"
import {
  absoluteLocalizedUrl,
  hreflangAlternates,
  localizedPath,
  ogLocale,
} from "@/i18n/routing"
import { SITE_MEDIA } from "@/config/assets"

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return new URL(normalized, SITE.url).toString()
}

export function buildPageMetadata({
  locale,
  title,
  description,
  path = "/",
  ogImage,
}: {
  locale: Locale
  title?: string
  description: string
  path?: string
  ogImage?: string
}) {
  const canonicalPath = localizedPath(locale, path)
  const canonical = absoluteLocalizedUrl(SITE.url, locale, path)
  const languages = hreflangAlternates(SITE.url, path)
  const pageTitle = title ? `${title} | ${SITE.name}` : SITE.title
  const image = ogImage ?? SITE_MEDIA.ogImage

  return {
    title: title ?? SITE.title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: SITE.name,
      locale: ogLocale(locale),
      alternateLocale: locale === "en" ? ["pt_BR"] : ["en_US"],
      type: "website" as const,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: pageTitle,
      description,
      images: [image],
    },
  }
}
