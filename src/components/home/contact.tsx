"use client"

import { Section } from "@/components/layout/section"
import { ButtonLink } from "@/components/ui/button-link"
import { IconGithub, IconInstagram, IconLinkedin, IconMail, IconWhatsapp } from "@/components/ui/icons"
import { MediumIcon } from "@/components/ui/medium-icon"
import { SOCIAL_LINKS } from "@/config/links"
import { useLocale } from "@/i18n/provider"

export function Contact() {
  const { t } = useLocale()
  const secondary = [
    { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", icon: IconLinkedin },
    { href: SOCIAL_LINKS.github, label: "GitHub", icon: IconGithub },
    { href: SOCIAL_LINKS.medium, label: "Medium", icon: MediumIcon },
    { href: SOCIAL_LINKS.instagram, label: "Instagram", icon: IconInstagram },
    { href: SOCIAL_LINKS.whatsapp, label: "WhatsApp", icon: IconWhatsapp },
  ]

  return (
    <Section id="contact">
      <h2 className="max-w-[12ch] text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-ink">{t.contact}</h2>
      <p className="mt-4 max-w-xl text-base leading-7 text-mute">{t.hireInvite}</p>
      <p className="mt-2 max-w-xl text-sm leading-6 text-faint">{t.timezone}</p>
      <div className="mt-8 flex flex-col items-start gap-6">
        <ButtonLink href={SOCIAL_LINKS.email}>
          <IconMail />
          {t.emailMe}
        </ButtonLink>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {secondary.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-mute transition-colors hover:text-ink"
              >
                <item.icon className="size-3.5" aria-hidden="true" />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
