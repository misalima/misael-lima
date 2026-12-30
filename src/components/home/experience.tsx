"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { localizedExperience } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

type ExperienceListItem = {
  title: string
  organization: string
  period?: string
  summary: string
  points: readonly string[]
  note?: string
  group: "software" | "additional"
}

function ExperienceList({
  items,
  compact = false,
}: {
  items: readonly ExperienceListItem[]
  compact?: boolean
}) {
  return (
    <ol className="divide-y divide-line border-t border-line">
      {items.map((item) => {
        const hasMeta = Boolean(item.organization || item.period)

        return (
          <li
            key={`${item.title}-${item.organization}-${item.period ?? "current"}`}
            className={
              hasMeta
                ? `grid grid-cols-1 gap-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10 ${compact ? "py-4" : "py-6"}`
                : compact
                  ? "py-4"
                  : "py-6"
            }
          >
            {hasMeta ? (
              <p className="text-sm leading-6 sm:pt-0.5">
                {item.organization ? <span className="block text-mute">{item.organization}</span> : null}
                {item.period ? (
                  <span className={`block text-faint ${item.organization ? "mt-1" : ""}`}>{item.period}</span>
                ) : null}
              </p>
            ) : null}
            <div>
              <h4 className="font-sans text-base font-medium tracking-[-0.02em] text-ink">{item.title}</h4>
              <p className={`max-w-2xl text-sm leading-6 text-mute ${compact ? "mt-2" : "mt-3"}`}>{item.summary}</p>
              {item.points.length > 0 ? (
                <ul className="mt-4 max-w-2xl space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-faint">
                      <span className="mt-[0.7em] size-1 shrink-0 rounded-full bg-faint/50" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.note ? <p className="mt-4 max-w-2xl text-sm leading-6 text-faint">{item.note}</p> : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function Experience({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const { locale, t } = useLocale()
  const items = localizedExperience(locale) as readonly ExperienceListItem[]
  const software = items.filter((item) => item.group === "software")
  const additional = items.filter((item) => item.group === "additional")

  return (
    <Section id="experience">
      <SectionHeading as={heading} title={t.experienceTitle} />
      <div className="mt-10 space-y-12">
        <div>
          <h3 className="text-xl tracking-[-0.02em] text-ink sm:text-2xl">{t.softwareExperience}</h3>
          <div className="mt-5">
            <ExperienceList items={software} />
          </div>
        </div>
        {additional.length > 0 ? (
          <div>
            <h3 className="text-xl tracking-[-0.02em] text-ink sm:text-2xl">{t.additionalExperience}</h3>
            <div className="mt-5">
              <ExperienceList items={additional} compact />
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
