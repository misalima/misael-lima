"use client"

import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { SOCIAL_LINKS } from "@/config/links"
import { SITE } from "@/config/site"
import { Container } from "@/components/layout/section"
import { MediumIcon } from "@/components/ui/medium-icon"
import { useLocale } from "@/i18n/provider"

export function Footer() {
  const { t } = useLocale()
  const footerLinks = [
    { href: SOCIAL_LINKS.github, label: "GitHub", icon: FaGithub },
    { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
    { href: SOCIAL_LINKS.medium, label: "Medium", icon: MediumIcon },
  ]

  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-ink">{SITE.name}</p>
          <p className="mt-1 text-sm text-mute">{t.engineerLine}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <ul className="flex items-center gap-3">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="inline-flex p-1 text-mute transition-colors hover:text-ink"
                >
                  <link.icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-faint">© 2026</p>
        </div>
      </Container>
    </footer>
  )
}
