"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { localizedEducation } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function Education() {
  const { locale, t } = useLocale()
  const entries = localizedEducation(locale)

  return (
    <Section id="education" className="py-12 sm:py-16">
      <SectionHeading title={t.educationTitle} />
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {entries.map((entry) => (
          <li
            key={entry.degree}
            className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] sm:items-baseline sm:gap-10 sm:py-5"
          >
            <p className="text-sm leading-6 text-mute">{entry.institution}</p>
            <div>
              <h3 className="font-sans text-base font-medium tracking-[-0.02em] text-ink">
                {entry.degree}
              </h3>
              {entry.status ? (
                <p className="mt-1.5 text-sm leading-6 text-faint">{entry.status}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
