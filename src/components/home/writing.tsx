"use client"

import { FaArrowUpRightFromSquare } from "react-icons/fa6"
import { Section, SectionHeading } from "@/components/layout/section"
import { ButtonLink } from "@/components/ui/button-link"
import { SOCIAL_LINKS } from "@/config/links"
import { localizedArticles } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

function formatDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en", {
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

export function Writing() {
  const { locale, t } = useLocale()
  const articles = localizedArticles(locale)

  return (
    <Section id="writing">
      <SectionHeading title={t.writingTitle} />
      <div className="mt-8 divide-y divide-line border-t border-line">
        {articles.slice(0, 3).map((article) => (
          <a
            key={article.url}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
          >
            <p className="text-sm text-faint">{formatDate(article.publishedAt, locale)}</p>
            <div>
              <h3 className="text-lg text-ink group-hover:text-accent-strong">{article.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">{article.description}</p>
              <p className="mt-3 text-sm text-faint">{article.tags.join(" · ")}</p>
            </div>
            <FaArrowUpRightFromSquare className="hidden text-faint group-hover:text-ink sm:block" />
          </a>
        ))}
      </div>
      <div className="mt-8 w-full flex justify-center">
        <ButtonLink href={SOCIAL_LINKS.medium} variant="secondary" external>
          {t.readOnMedium}
        </ButtonLink>
      </div>
    </Section>
  )
}
