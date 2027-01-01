"use client"

import Link from "next/link"
import { IconArrowRight } from "@/components/ui/icons"
import { ProjectMedia } from "@/components/projects/project-media"
import type { Project } from "@/content/types"
import { useLocale } from "@/i18n/provider"
import { localizedPath } from "@/i18n/routing"
import { cn } from "@/lib/utils"

export function ProjectCard({
  project,
  layout = "grid",
}: {
  project: Project
  layout?: "grid" | "product" | "system"
}) {
  const { locale, t } = useLocale()
  const href = localizedPath(locale, `/work/${project.slug}`)
  const cta = project.entryPoint ?? t.viewCaseStudy

  if (layout === "product") {
    return (
      <article className="border-b border-line py-8 sm:py-10">
        <Link
          href={href}
          className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end lg:gap-12"
        >
          <ProjectMedia
            src={project.media.hero}
            alt={project.media.heroAlt}
            fallback={project.media.heroType}
            title={project.name}
            className="aspect-[16/10] w-full border border-line transition-[border-color] duration-200 ease-[var(--ease-out-soft)] group-hover:border-accent group-focus-visible:border-accent"
          />
          <div className="min-w-0 pb-1">
            <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
            <h3 className="mt-2 text-2xl text-ink sm:text-[1.75rem]">{project.name}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-mute">{project.tagline}</p>
            {project.cardStatus ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-faint">{project.cardStatus}</p>
            ) : null}
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-mute transition-colors duration-200 group-hover:text-accent-strong">
              {cta}
              <IconArrowRight className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </article>
    )
  }

  if (layout === "system") {
    return (
      <article className="border-b border-line py-8 sm:py-10">
        <Link
          href={href}
          className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12"
        >
          <div className="min-w-0 order-2 lg:order-1">
            <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
            <h3 className="mt-2 text-2xl text-ink sm:text-[1.75rem]">{project.name}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-mute">{project.tagline}</p>
            {project.cardStatus ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-faint">{project.cardStatus}</p>
            ) : null}
            <p className="mt-4 max-w-md font-mono text-[12px] leading-5 text-faint">
              {project.stack.slice(0, 4).join(" → ")}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-mute transition-colors duration-200 group-hover:text-accent-strong">
              {cta}
              <IconArrowRight className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5" />
            </span>
          </div>
          <ProjectMedia
            src={project.media.hero}
            alt={project.media.heroAlt}
            fallback={project.media.heroType}
            title={project.name}
            className="order-1 aspect-[16/10] w-full border border-line transition-[border-color] duration-200 ease-[var(--ease-out-soft)] group-hover:border-accent group-focus-visible:border-accent lg:order-2"
          />
        </Link>
      </article>
    )
  }

  return (
    <article className="border-r border-b border-line transition-[box-shadow] duration-200 ease-[var(--ease-out-soft)] hover:shadow-[inset_0_0_0_1px_var(--color-accent)]">
      <Link href={href} className="group flex h-full cursor-pointer flex-col p-6">
        <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
        <h3 className="mt-2 text-2xl text-ink sm:text-[1.75rem]">{project.name}</h3>
        <p className="mt-2 text-sm leading-6 text-mute">{project.tagline}</p>
        {project.cardStatus ?? project.status ? (
          <p className="mt-3 max-w-xl text-sm leading-6 text-faint">{project.cardStatus ?? project.status}</p>
        ) : null}
        <span
          className={cn(
            "mt-6 inline-flex items-center gap-2 text-sm text-mute transition-colors duration-200",
            "group-hover:text-accent-strong",
          )}
        >
          {cta}
          <IconArrowRight className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5" />
        </span>
      </Link>
    </article>
  )
}
