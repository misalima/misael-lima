import type { MetadataRoute } from "next"
import { SITE } from "@/config/site"
import { CASE_STUDIES } from "@/content/projects"
import { LOCALES } from "@/i18n/config"
import { absoluteLocalizedUrl } from "@/i18n/routing"

export default function sitemap(): MetadataRoute.Sitemap {
  const barePages = ["/", "/work"] as const
  const pages = LOCALES.flatMap((locale) =>
    barePages.map((path) => ({
      url: absoluteLocalizedUrl(SITE.url, locale, path),
      lastModified: new Date(),
    })),
  )

  const projects = LOCALES.flatMap((locale) =>
    CASE_STUDIES.map((project) => ({
      url: absoluteLocalizedUrl(SITE.url, locale, `/work/${project.slug}`),
      lastModified: new Date(),
    })),
  )

  return [...pages, ...projects]
}
