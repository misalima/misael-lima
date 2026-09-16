"use client"

import { FaArrowRight, FaGithub } from "react-icons/fa6"
import { ProjectMedia } from "@/components/projects/project-media"
import { ButtonLink } from "@/components/ui/button-link"
import { cn } from "@/lib/utils"
import type { Project } from "@/content/types"
import { useLocale } from "@/i18n/provider"

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLocale()

  if (project.placeholder) {
    return (
      <article className="border border-dashed border-line px-6 py-8 sm:px-8">
        <h3 className="text-2xl text-ink">{project.name}</h3>
        <p className="mt-3 max-w-xl text-mute">{project.tagline}</p>
      </article>
    )
  }

  return (
    <article className="grid grid-cols-1 border-t border-line lg:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-between py-8 pr-0 lg:py-10 lg:pr-12">
        <div>
          <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
          <h3 className="mt-2 text-3xl text-ink">{project.name}</h3>
          <p className="mt-3 text-base leading-7 text-mute">{project.tagline}</p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-faint">{t.problem}</dt>
              <dd className="mt-1 text-ink/90">{project.problem}</dd>
            </div>
            <div>
              <dt className="text-faint">{t.built}</dt>
              <dd className="mt-1 text-ink/90">{project.solution}</dd>
            </div>
            <div>
              <dt className="text-faint">{t.role}</dt>
              <dd className="mt-1 text-ink/90">{project.role.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-faint">{t.stack}</dt>
              <dd className="mt-1 text-ink/90">{project.stack.join(" · ")}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href={`/work/${project.slug}`}>
            {t.viewCaseStudy}
            <FaArrowRight size={12} />
          </ButtonLink>
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink"
            >
              <FaGithub />
              GitHub
            </a>
          ) : null}
        </div>
      </div>
      <div className={cn("min-w-0 border-t border-line py-8 lg:border-t-0 lg:border-l lg:py-10 lg:pl-12")}>
        <ProjectMedia
          src={project.media.hero}
          alt={project.media.heroAlt}
          fallback={project.media.heroType}
          title={project.name}
          className="h-auto w-full min-h-[220px] lg:h-full lg:min-h-[380px]"
        />
      </div>
    </article>
  )
}
