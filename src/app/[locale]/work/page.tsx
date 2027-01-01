import type { Metadata } from "next"
import { WorkList } from "@/components/projects/work-list"
import { isLocale, type Locale } from "@/i18n/config"
import { ui } from "@/i18n/copy"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  const locale = raw as Locale
  const t = ui(locale)
  return buildPageMetadata({
    locale,
    title: t.caseStudies,
    description: t.caseStudiesDescription,
    path: "/work",
  })
}

export default function WorkPage() {
  return <WorkList />
}
