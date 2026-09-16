"use client"

import { IconArrowUpRight, IconBrazilFlag } from "@/components/ui/icons"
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
            className="group relative grid grid-cols-1 gap-2 py-3.5 pr-16 transition-colors duration-200 hover:bg-panel sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-start sm:gap-8 sm:px-3 sm:pr-3"
          >
            <p className="text-sm text-faint">{formatDate(article.publishedAt, locale)}</p>
            <div>
              <h3 className="text-lg text-ink">{article.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">{article.description}</p>
              <p className="mt-3 text-sm text-faint">{article.tags.join(" · ")}</p>
            </div>
            <div className="absolute right-0 top-3.5 flex flex-col items-end gap-3 sm:static sm:pt-1">
              {article.language === "pt" ? (
                <span
                  className="group/lang relative inline-flex items-center gap-1.5 border border-line bg-canvas px-2 py-1 text-[11px] font-medium tracking-[0.06em] text-mute"
                  aria-label={t.articleLanguageHint}
                >
                  <IconBrazilFlag className="h-3 w-[18px]" />
                  <span aria-hidden="true">PT</span>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute right-0 top-[calc(100%+0.45rem)] z-20 w-max max-w-[16rem] border border-line bg-panel px-2.5 py-1.5 text-left text-xs font-normal normal-case tracking-normal text-mute opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-200 ease-[var(--ease-out-soft)] translate-y-1 group-hover/lang:translate-y-0 group-hover/lang:opacity-100 group-focus-within/lang:translate-y-0 group-focus-within/lang:opacity-100"
                  >
                    {t.articleLanguageHint}
                  </span>
                </span>
              ) : null}
              <IconArrowUpRight className="hidden text-faint transition-colors group-hover:text-ink sm:block" />
            </div>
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
