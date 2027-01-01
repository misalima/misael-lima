import type { Metadata } from "next"
import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { Education } from "@/components/home/education"
import { Experience } from "@/components/home/experience"
import { Hero } from "@/components/home/hero"
import { SelectedWork } from "@/components/home/selected-work"
import { Writing } from "@/components/home/writing"
import { siteDescription } from "@/config/site"
import { isLocale, type Locale } from "@/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  return buildPageMetadata({
    locale: raw as Locale,
    description: siteDescription(raw as Locale),
    path: "/",
  })
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Education />
      <Writing />
      <About />
      <Contact />
    </>
  )
}
