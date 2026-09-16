"use client"

import { FaGithub } from "react-icons/fa6"
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram"
import { CodeSnippet } from "@/components/projects/code-snippet"
import { EngineeringDecision } from "@/components/projects/engineering-decision"
import { ProjectGallery } from "@/components/projects/project-gallery"
import { ProjectMedia } from "@/components/projects/project-media"
import { SystemFlow } from "@/components/projects/system-flow"
import { Container } from "@/components/layout/section"
import { ButtonLink } from "@/components/ui/button-link"
import { getVerifiedMetrics } from "@/lib/projects"
import { localizeProject } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"
import type { Project } from "@/content/types"

export function CaseStudy({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const item = localizeProject(project, locale)
  const metrics = getVerifiedMetrics(item)

  return (
    <article className="pb-20">
      <Container className="pt-8 sm:pt-12">
        <p className="text-sm text-faint">{item.categories.join(" · ")}</p>
        <h1 className="mt-3 text-4xl text-ink sm:text-5xl">{item.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-mute">{item.tagline}</p>
        <dl className="mt-8 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div className="min-w-0">
            <dt className="text-faint">{t.role}</dt>
            <dd className="mt-1 text-ink">{item.role.join(" · ")}</dd>
          </div>
          {item.timeline ? (
            <div className="min-w-0">
              <dt className="text-faint">{t.timeline}</dt>
              <dd className="mt-1 text-ink">{item.timeline}</dd>
            </div>
          ) : null}
          <div className="min-w-0">
            <dt className="text-faint">{t.stack}</dt>
            <dd className="mt-1 text-ink">{item.stack.join(" · ")}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          {item.github ? (
            <ButtonLink href={item.github} variant="secondary" external>
              <FaGithub />
              GitHub
            </ButtonLink>
          ) : null}
          {item.live ? (
            <ButtonLink href={item.live} variant="secondary" external>
              {t.live}
            </ButtonLink>
          ) : null}
        </div>
        <div className="mt-10">
          <ProjectMedia
            src={item.media.hero}
            alt={item.media.heroAlt}
            fallback={item.media.heroType}
            title={item.name}
            priority
            className="aspect-[16/10] w-full min-h-[220px] sm:min-h-[420px]"
          />
        </div>
      </Container>

      <Container className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="text-2xl text-ink">{t.context}</h2>
            <p className="mt-3 text-base leading-7 text-mute">{item.context}</p>
          </section>
          <section>
            <h2 className="text-2xl text-ink">{t.problem}</h2>
            <p className="mt-3 text-base leading-7 text-mute">{item.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl text-ink">{t.solution}</h2>
            <p className="mt-3 text-base leading-7 text-mute">{item.solution}</p>
          </section>
        </div>
        <aside className="space-y-10 lg:col-span-4">
          <div>
            <h2 className="text-sm text-ink">{t.owned}</h2>
            <ul className="mt-3 space-y-2 text-sm text-mute">
              {item.role.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
          {metrics.length > 0 ? (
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
          ) : null}
        </aside>
      </Container>

      {item.architecture ? (
        <Container className="mt-12">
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
        <Container className="mt-12">
          <h2 className="text-2xl text-ink">{t.systemFlow}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-mute">{t.systemFlowHint}</p>
          <div className="mt-8">
            <SystemFlow steps={item.flow} />
          </div>
        </Container>
      ) : null}

      {item.decisions && item.decisions.length > 0 ? (
        <Container className="mt-12">
          <h2 className="text-2xl text-ink">{t.decisionsTitle}</h2>
          <div className="mt-4">
            {item.decisions.map((decision) => (
              <div key={decision.id} id={decision.id} className="scroll-mt-28">
                <EngineeringDecision
                  title={decision.title}
                  context={decision.context}
                  decision={decision.decision}
                  alternatives={decision.alternatives}
                  tradeoffs={decision.tradeoffs}
                />
              </div>
            ))}
          </div>
        </Container>
      ) : null}

      {item.snippets && item.snippets.length > 0 ? (
        <Container className="mt-12 space-y-4">
          <h2 className="text-2xl text-ink">{t.code}</h2>
          {item.snippets.map((snippet) => (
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
        <Container className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          {item.challenges?.map((entry) => (
            <article key={entry.title}>
              <h3 className="text-lg text-ink">{entry.title}</h3>
              <p className="mt-2 text-sm leading-7 text-mute">{entry.description}</p>
            </article>
          ))}
          {item.productionConcerns?.map((entry) => (
            <article key={entry.title}>
              <h3 className="text-lg text-ink">{entry.title}</h3>
              <p className="mt-2 text-sm leading-7 text-mute">{entry.description}</p>
            </article>
          ))}
        </Container>
      ) : null}

      {item.lessons && item.lessons.length > 0 ? (
        <Container className="mt-12">
          <h2 className="text-2xl text-ink">{t.lessons}</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-mute">
            {item.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </Container>
      ) : null}

      {item.media.gallery.length > 0 ? (
        <Container className="mt-12">
          <h2 className="text-2xl text-ink">{t.interface}</h2>
          <div className="mt-6">
            <ProjectGallery items={item.media.gallery} projectName={item.name} />
          </div>
        </Container>
      ) : null}
    </article>
  )
}
