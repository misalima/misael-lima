"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { localizedProfile } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function About() {
  const { locale, t } = useLocale()
  const profile = localizedProfile(locale)

  return (
    <Section id="about">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeading title={t.aboutTitle} />
          <div className="mt-6 space-y-5 text-base leading-7 text-mute">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg text-ink">{t.technology}</h3>
          <dl className="mt-5 space-y-4">
            {Object.entries(profile.technologies).map(([group, items]) => (
              <div key={group}>
                <dt className="text-sm text-ink">{group}</dt>
                <dd className="mt-1 text-sm text-mute">{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <h3 className="text-lg text-ink">{t.exploring}</h3>
            <p className="mt-3 text-sm leading-6 text-mute">{profile.exploring.join(" · ")}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
