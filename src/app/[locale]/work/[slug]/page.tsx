import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudy } from "@/components/projects/case-study"
import { CASE_STUDIES } from "@/content/projects"
import { LOCALES, isLocale, type Locale } from "@/i18n/config"
import { localizeProject } from "@/i18n/localize"
import { absoluteLocalizedUrl, hreflangAlternates, localizedPath, ogLocale } from "@/i18n/routing"
import { getProject } from "@/lib/projects"
import { SITE } from "@/config/site"

interface PageProps {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CASE_STUDIES.map((project) => ({ locale, slug: project.slug })),
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) return {}
  const locale = raw as Locale
  const project = getProject(slug)
  if (!project) return {}
  const item = localizeProject(project, locale)
  const path = `/work/${project.slug}`
  const ogImages = item.media.hero
    ? [
        {
          url: item.media.hero,
          width: 1600,
          height: 900,
          alt: item.media.heroAlt,
        },
      ]
    : undefined

  return {
    title: item.name,
    description: item.tagline,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: hreflangAlternates(SITE.url, path),
    },
    openGraph: {
      title: `${item.name} | ${SITE.name}`,
      description: item.tagline,
      url: absoluteLocalizedUrl(SITE.url, locale, path),
      locale: ogLocale(locale),
      type: "article",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.name} | ${SITE.name}`,
      description: item.tagline,
      images: item.media.hero ? [item.media.hero] : undefined,
    },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale: raw, slug } = await params
  if (!isLocale(raw)) notFound()
  const project = getProject(slug)
  if (!project) notFound()

  return <CaseStudy project={project} />
}
