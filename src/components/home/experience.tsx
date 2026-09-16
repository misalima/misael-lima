"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { localizedExperience } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function Experience() {
  const { locale, t } = useLocale()
  const items = localizedExperience(locale)

  return (
    <Section id="experience">
      <SectionHeading title={t.experienceTitle} />
      <ol className="mt-8 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={item.title} className="py-7">
            <h3 className="text-lg text-ink">{item.title}</h3>
            <p className="mt-1 text-sm text-mute">
              {item.period ? `${item.organization} · ${item.period}` : item.organization}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-mute">{item.summary}</p>
            <ul className="mt-4 max-w-3xl space-y-2 text-sm text-ink/85">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
