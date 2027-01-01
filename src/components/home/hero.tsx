"use client"

import { HeroPortrait } from "@/components/home/hero-portrait"
import { IconArrowDown, IconDownload, IconGithub, IconLinkedin, IconMail } from "@/components/ui/icons"
import { ButtonLink } from "@/components/ui/button-link"
import { RESUME_PATH, SOCIAL_LINKS } from "@/config/links"
import { SITE } from "@/config/site"
import { useLocale } from "@/i18n/provider"
import { scrollToSection } from "@/lib/scroll-to-section"

export function Hero() {
  const { t } = useLocale()

  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 sm:py-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.75fr)] lg:items-center lg:gap-16">
        <div className="hero-copy">
          <h1 className="max-w-[10ch] text-[clamp(2.75rem,7vw,5rem)] leading-[0.98] tracking-[-0.035em] text-ink">
            {SITE.name}
          </h1>
          <p className="mt-5 max-w-[28ch] font-display text-2xl leading-snug tracking-[-0.02em] text-ink sm:text-[1.75rem]">
            {t.headline}
          </p>
          {t.summary ? (
            <p className="mt-4 max-w-[62ch] text-base leading-7 text-mute">{t.summary}</p>
          ) : null}
          {t.currentRole ? (
            <p className="mt-4 text-sm text-accent-strong">{t.currentRole}</p>
          ) : null}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={SOCIAL_LINKS.email}>
              <IconMail />
              {t.emailMe}
            </ButtonLink>
            <ButtonLink href={RESUME_PATH} variant="secondary" download>
              <IconDownload />
              {t.downloadCv}
            </ButtonLink>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-mute transition-colors duration-200 hover:text-accent-strong"
            >
              <IconLinkedin />
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-mute transition-colors duration-200 hover:text-accent-strong"
            >
              <IconGithub />
              GitHub
            </a>
          </div>
          <a
            href="#work"
            data-section-nav="true"
            onClick={(event) => {
              event.preventDefault()
              if (window.location.hash.slice(1) !== "work") {
                history.pushState(null, "", "#work")
              }
              scrollToSection("work")
            }}
            className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-faint transition-colors duration-200 hover:text-mute"
          >
            {t.exploreWork}
            <IconArrowDown className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-y-0.5" />
          </a>
        </div>
        <HeroPortrait />
      </div>
    </section>
  )
}
