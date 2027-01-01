"use client"

import Link from "next/link"
import { IconArrowRight } from "@/components/ui/icons"
import { Section, SectionHeading } from "@/components/layout/section"
import { localizedCaseStudies } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"
import { localizedPath } from "@/i18n/routing"

export function EngineeringDecisions() {
  const { locale, t } = useLocale()
  const decisions = localizedCaseStudies(locale).flatMap((project) =>
    (project.decisions ?? [])
      .filter((decision) => decision.featured)
      .map((decision) => ({ ...decision, projectName: project.name })),
  )

  return (
    <Section id="decisions">
      <SectionHeading title={t.decisionsTitle} description={t.decisionsDescription} />
      <div className="mt-8 divide-y divide-line border-t border-line">
        {decisions.map((decision) => (
          <article
            key={decision.id}
            className="grid grid-cols-1 gap-2 py-3.5 transition-colors duration-200 hover:bg-panel sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 sm:px-3"
          >
            <p className="text-sm text-faint">{decision.projectName}</p>
            <div>
              <h3 className="text-lg text-ink">{decision.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">{decision.homeSummary}</p>
            </div>
            <Link
              href={`${localizedPath(locale, `/work/${decision.projectSlug}`)}#${decision.id}`}
              className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink"
            >
              {t.readDecision}
              <IconArrowRight />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  )
}
