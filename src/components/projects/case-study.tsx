"use client"

import Link from "next/link"
import { IconGithub } from "@/components/ui/icons"
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram"
import { CodeSnippet } from "@/components/projects/code-snippet"
import { EngineeringDecision } from "@/components/projects/engineering-decision"
import { LightboxTrigger } from "@/components/projects/image-lightbox"
import { ProjectGallery } from "@/components/projects/project-gallery"
import { ProjectMedia } from "@/components/projects/project-media"
import { SystemFlow } from "@/components/projects/system-flow"
import { Container } from "@/components/layout/section"
import { ButtonLink } from "@/components/ui/button-link"
import { CASE_STUDIES } from "@/content/projects"
import { getVerifiedMetrics } from "@/lib/projects"
import { localizeProject } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"
import { localizedPath } from "@/i18n/routing"
import { SOCIAL_LINKS } from "@/config/links"
import type { Project } from "@/content/types"

export function CaseStudy({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const item = localizeProject(project, locale)
  const metrics = getVerifiedMetrics(item)
  const currentIndex = CASE_STUDIES.findIndex((entry) => entry.slug === item.slug)
  const next =
    CASE_STUDIES.length > 1 && currentIndex >= 0
      ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length]
      : undefined
  const nextItem = next && next.slug !== item.slug ? localizeProject(next, locale) : null
  const hasGallery = item.media.gallery.some((entry) => Boolean(entry.src))
  const architectureEvidence =
    item.slug === "edunex" && item.decisions?.some((entry) => entry.id === "async-ai")
      ? item.snippets?.find(
          (snippet) => snippet.filename === "internal/infra/postgres/analysis_job_repository.go",
        )
      : item.slug === "memora" && item.decisions?.some((entry) => entry.id === "four-layer-memory")
        ? item.snippets?.find((snippet) => snippet.filename === "memory/memory.service.ts")
        : undefined
  const remainingSnippets = item.snippets?.filter((snippet) => snippet !== architectureEvidence) ?? []

  const toc: Array<{ id: string; label: string }> = [
    { id: "problem", label: t.problem },
    { id: "status", label: t.status },
  ]
  if (hasGallery) toc.push({ id: "interface", label: t.interface })
  if (item.architecture) toc.push({ id: "architecture", label: t.architecture })
  if (item.flow && item.flow.length > 0) toc.push({ id: "flow", label: t.systemFlow })
  if (item.decisions && item.decisions.length > 0) toc.push({ id: "decisions", label: t.decisionsTitle })
  if (item.lessons && item.lessons.length > 0) toc.push({ id: "lessons", label: t.lessons })

  return (
    <article className="pb-20">
      <Container className="pt-8 sm:pt-12">
        <p className="text-sm text-faint">{item.categories.join(" · ")}</p>
        <h1 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-ink">{item.name}</h1>
        <p className="mt-4 max-w-[68ch] text-lg leading-8 text-mute">{item.tagline}</p>
        <p className="mt-6 max-w-[68ch] text-base leading-[1.65] text-mute">{item.ownership}</p>
        <dl className="mt-8 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-faint">{t.stack}</dt>
            <dd className="mt-1 text-ink">{item.stack.join(" · ")}</dd>
          </div>
          {item.timeline ? (
            <div className="min-w-0">
              <dt className="text-faint">{t.timeline}</dt>
              <dd className="mt-1 text-ink">{item.timeline}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          {item.github ? (
            <ButtonLink href={item.github} variant="secondary" external>
              <IconGithub />
              GitHub
            </ButtonLink>
          ) : null}
        </div>

        <nav aria-label={t.onThisPage} className="mt-10 border-y border-line py-3 text-sm">
          <p className="font-medium text-ink">{t.onThisPage}</p>
          <ul className="mt-1 flex flex-wrap gap-x-5">
            {toc.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`} className="inline-flex min-h-11 items-center text-mute underline decoration-line hover:text-accent-strong focus-visible:text-accent-strong">
                  {entry.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {item.media.hero ? (
          <div className="mt-10 max-w-5xl">
            <LightboxTrigger
              images={[
                {
                  src: item.media.hero,
                  alt: item.media.heroAlt,
                  fallback: item.media.heroType,
                },
              ]}
              projectName={item.name}
              className="group block w-full cursor-zoom-in text-left"
            >
              <ProjectMedia
                src={item.media.hero}
                alt={item.media.heroAlt}
                fallback={item.media.heroType}
                title={item.name}
                priority
                className="aspect-[16/10] w-full border border-line transition-[border-color] duration-200 ease-[var(--ease-out-soft)] group-hover:border-accent group-focus-visible:border-accent"
              />
            </LightboxTrigger>
          </div>
        ) : null}
      </Container>

      <Container className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section id="problem" className="scroll-mt-28">
            <h2 className="text-2xl text-ink">{t.problem}</h2>
            <p className="mt-3 max-w-[68ch] text-base leading-[1.65] text-mute">{item.context}</p>
            <p className="mt-5 max-w-[68ch] text-base leading-[1.65] text-mute">{item.solution}</p>
          </section>
          <section id="status" className="scroll-mt-28">
            <h2 className="text-2xl text-ink">{t.status}</h2>
            <p className="mt-3 max-w-[68ch] text-base leading-[1.65] text-mute">
              {item.status}
              {item.institutionalSite ? (
                <>
                  {" "}
                  <a href={item.institutionalSite} className="text-ink underline hover:text-accent-strong">
                    {t.institutionalSite}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </section>
        </div>
        {metrics.length > 0 ? (
          <aside className="lg:col-span-4">
            <div>
              <h2 className="text-sm text-ink">{t.metrics}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {metrics.map((metric) => (
                  <li key={metric.label}>
                    <span className="text-ink">{metric.value}</span>
                    <span className="ml-2 text-mute">{metric.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        ) : null}
      </Container>

      {hasGallery ? (
        <Container id="interface" className="mt-14 scroll-mt-28">
          <h2 className="text-2xl text-ink">{t.interface}</h2>
          <div className="mt-6">
            <ProjectGallery items={item.media.gallery} projectName={item.name} />
          </div>
        </Container>
      ) : null}

      {item.architecture ? (
        <Container id="architecture" className="mt-14 scroll-mt-28">
          <h2 className="text-2xl text-ink">{t.architecture}</h2>
          <div className="mt-6">
            <ArchitectureDiagram
              nodes={item.architecture.nodes}
              connections={item.architecture.connections}
              caption={item.architecture.caption}
            />
          </div>
        </Container>
      ) : null}

      {item.flow && item.flow.length > 0 ? (
        <Container id="flow" className="mt-14 scroll-mt-28">
          <h2 className="text-2xl text-ink">{t.systemFlow}</h2>
          <p className="mt-3 max-w-[68ch] text-sm leading-7 text-mute">{t.systemFlowHint}</p>
          <div className="mt-8">
            <SystemFlow steps={item.flow} />
          </div>
        </Container>
      ) : null}

      {item.decisions && item.decisions.length > 0 ? (
        <Container id="decisions" className="mt-14 scroll-mt-28">
          <h2 className="text-2xl text-ink">{t.decisionsTitle}</h2>
          <div className="mt-4">
            {item.decisions.map((decision) => {
              const evidence =
                decision.id === "async-ai" || decision.id === "four-layer-memory"
                  ? architectureEvidence
                  : undefined
              return (
                <div key={decision.id} id={decision.id} className="scroll-mt-28">
                  <EngineeringDecision
                    title={decision.title}
                    context={decision.context}
                    decision={decision.decision}
                    alternatives={decision.alternatives}
                    tradeoffs={decision.tradeoffs}
                    evidence={evidence}
                  />
                </div>
              )
            })}
          </div>
        </Container>
      ) : null}

      {remainingSnippets.length > 0 ? (
        <Container className="mt-14 space-y-4">
          <h2 className="text-2xl text-ink">{t.code}</h2>
          {remainingSnippets.map((snippet) => (
            <CodeSnippet
              key={snippet.code}
              code={snippet.code}
              language={snippet.language}
              filename={snippet.filename}
              caption={snippet.caption}
            />
          ))}
        </Container>
      ) : null}

      {(item.challenges && item.challenges.length > 0) ||
      (item.productionConcerns && item.productionConcerns.length > 0) ? (
        <Container className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {item.challenges?.map((entry) => (
            <article key={entry.title}>
              <h3 className="text-lg text-ink">{entry.title}</h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-7 text-mute">{entry.description}</p>
            </article>
          ))}
          {item.productionConcerns?.map((entry) => (
            <article key={entry.title}>
              <h3 className="text-lg text-ink">{entry.title}</h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-7 text-mute">{entry.description}</p>
            </article>
          ))}
        </Container>
      ) : null}

      {item.lessons && item.lessons.length > 0 ? (
        <Container id="lessons" className="mt-14 scroll-mt-28">
          <h2 className="text-2xl text-ink">{t.lessons}</h2>
          <ul className="mt-4 max-w-[68ch] space-y-3 text-base leading-[1.65] text-mute">
            {item.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </Container>
      ) : null}

      <Container className="mt-16 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href={localizedPath(locale, "/work")}
            className="text-sm text-mute transition-colors hover:text-accent-strong"
          >
            {t.backToWork}
          </Link>
          {nextItem ? (
            <Link
              href={localizedPath(locale, `/work/${nextItem.slug}`)}
              className="text-sm text-mute transition-colors hover:text-accent-strong"
            >
              {t.nextCaseStudy}: {nextItem.name}
            </Link>
          ) : null}
        </div>
        <ButtonLink href={SOCIAL_LINKS.email}>{t.emailMe}</ButtonLink>
      </Container>
    </article>
  )
}
