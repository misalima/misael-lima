"use client"

import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6"
import { Section } from "@/components/layout/section"
import { MediumIcon } from "@/components/ui/medium-icon"
import { EMAIL_LABEL, SOCIAL_LINKS } from "@/config/links"
import { useLocale } from "@/i18n/provider"

export function Contact() {
  const { t } = useLocale()
  const contacts = [
    { href: SOCIAL_LINKS.github, label: "GitHub", icon: FaGithub },
    { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
    { href: SOCIAL_LINKS.medium, label: "Medium", icon: MediumIcon },
    { href: SOCIAL_LINKS.instagram, label: "Instagram", icon: FaInstagram },
    { href: SOCIAL_LINKS.email, label: EMAIL_LABEL, icon: FaEnvelope },
  ]

  return (
    <Section id="contact">
      <h2 className="max-w-2xl text-4xl text-ink sm:text-5xl">{t.contact}</h2>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        {contacts.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink"
            >
              <item.icon className="size-[15px]" aria-hidden="true" />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
