"use client"

import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { TechnicalVisualPlaceholder } from "@/components/home/technical-visual"
import { SOCIAL_LINKS } from "@/config/links"
import { useLocale } from "@/i18n/provider"

export function Hero() {
  const { t } = useLocale()

  return (
    <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.75fr)] lg:items-center">
        <div>
          <p className="text-sm text-mute">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.12] text-ink sm:text-5xl lg:text-[3.25rem]">
            {t.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-mute sm:text-lg">{t.summary}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink"
            >
              <FaGithub />
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink"
            >
              <FaLinkedinIn />
              LinkedIn
            </a>
          </div>
        </div>
        <TechnicalVisualPlaceholder />
      </div>
    </section>
  )
}
