"use client"

import { IconArrowUpRight } from "@/components/ui/icons"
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
            className="group grid grid-cols-1 gap-2 py-3.5 transition-colors duration-200 hover:bg-panel sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 sm:px-3"
          >
            <p className="text-sm text-faint">{formatDate(article.publishedAt, locale)}</p>
            <div>
              <h3 className="text-lg text-ink">{article.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">{article.description}</p>
              <p className="mt-3 text-sm text-faint">
                {article.language === "pt" ? `${t.articleLanguage} · ` : ""}
                {article.tags.join(" · ")}
              </p>
            </div>
            <IconArrowUpRight className="hidden text-faint transition-colors group-hover:text-ink sm:block" />
          </a>
        ))}
      </div>
      <div className="mt-8">
        <ButtonLink href={SOCIAL_LINKS.medium} variant="secondary" external>
          {t.readOnMedium}
        </ButtonLink>
      </div>
    </Section>
  )
}
