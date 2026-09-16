"use client"

import { Section, SectionHeading } from "@/components/layout/section"
import { localizedProfile } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function EngineeringFocus() {
  const { locale, t } = useLocale()
  const profile = localizedProfile(locale)

  return (
    <Section id="focus">
      <SectionHeading title={t.focusTitle} />
      <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-8 sm:grid-cols-2">
        {profile.focus.map((item) => (
          <article key={item.title}>
            <h3 className="text-lg text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-mute">{item.body}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
