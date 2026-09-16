"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { techIcon } from "@/components/ui/tech-icons"
import { localizedProfile } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function About({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const { locale, t } = useLocale()
  const profile = localizedProfile(locale)

  return (
    <Section id="about">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeading as={heading} title={t.aboutTitle} />
          <div className="mt-6 space-y-5 text-base leading-7 text-mute">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl tracking-[-0.02em] text-ink sm:text-2xl">{t.technology}</h3>
          <dl className="mt-6 divide-y divide-line border-t border-line">
            {Object.entries(profile.technologies).map(([group, items]) => (
              <div
                key={group}
                className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-[6.75rem_minmax(0,1fr)] sm:items-baseline sm:gap-5 sm:py-4"
              >
                <dt className="text-[13px] leading-5 text-faint">{group}</dt>
                <dd className="min-w-0">
                  <ul className="flex flex-nowrap items-center gap-x-3 overflow-x-auto">
                    {items.map((item) => {
                      const Icon = techIcon(item)
                      return (
                        <li
                          key={item}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] leading-5 text-ink"
                        >
                          {Icon ? (
                            <Icon className="size-3.5 shrink-0 text-mute" aria-hidden="true" />
                          ) : null}
                          <span>{item}</span>
                        </li>
                      )
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <h3 className="text-xl tracking-[-0.02em] text-ink sm:text-2xl">{t.exploring}</h3>
            <p className="mt-3 text-sm leading-6 text-mute">{profile.exploring}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
