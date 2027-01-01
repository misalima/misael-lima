"use client"

import Link from "next/link"
import { IconArrowRight, IconGithub } from "@/components/ui/icons"
import { LightboxTrigger, type LightboxImage } from "@/components/projects/image-lightbox"
import { ProjectMedia } from "@/components/projects/project-media"
import type { Project } from "@/content/types"
import { useLocale } from "@/i18n/provider"
import { localizedPath } from "@/i18n/routing"
import { cn } from "@/lib/utils"

function githubLabel(slug: string, t: { viewBackendOnGithub: string; viewCode: string }) {
  return slug === "edunex" ? t.viewBackendOnGithub : t.viewCode
}

function cardImages(project: Project): LightboxImage[] {
  if (!project.media.hero) return []
  return [
    {
      src: project.media.hero,
      alt: project.media.heroAlt,
      fallback: project.media.heroType,
    },
  ]
}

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
  const images = cardImages(project)

  if (layout === "product") {
    return (
      <article className="border-b border-line py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <LightboxTrigger
            images={images}
            projectName={project.name}
            className="group w-full cursor-zoom-in text-left"
          >
            <ProjectMedia
              src={project.media.hero}
              alt={project.media.heroAlt}
              fallback={project.media.heroType}
              title={project.name}
              className="aspect-[16/10] w-full border border-line transition-[border-color] duration-200 ease-[var(--ease-out-soft)] group-hover:border-accent group-focus-visible:border-accent"
            />
          </LightboxTrigger>
          <div className="min-w-0 pb-1">
            <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
            <h3 className="mt-2 text-2xl text-ink sm:text-[1.75rem]">
              <Link
                href={href}
                className="transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
              >
                {project.name}
              </Link>
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-mute">{project.tagline}</p>
            {project.cardStatus ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-faint">{project.cardStatus}</p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href={href}
                className="group inline-flex items-center gap-2 text-sm text-mute transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
              >
                {cta}
                <IconArrowRight className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5" />
              </Link>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-faint transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
                >
                  <IconGithub className="size-3.5" aria-hidden="true" />
                  {githubLabel(project.slug, t)}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    )
  }

  if (layout === "system") {
    return (
      <article className="border-b border-line py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12">
          <div className="min-w-0 order-2 lg:order-1">
            <p className="text-sm text-faint">{project.categories.join(" · ")}</p>
            <h3 className="mt-2 text-2xl text-ink sm:text-[1.75rem]">
              <Link
                href={href}
                className="transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
              >
                {project.name}
              </Link>
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-mute">{project.tagline}</p>
            {project.cardStatus ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-faint">{project.cardStatus}</p>
            ) : null}
            <p className="mt-4 max-w-md font-mono text-[12px] leading-5 text-faint">
              {project.stack.slice(0, 4).join(" → ")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href={href}
                className="group inline-flex items-center gap-2 text-sm text-mute transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
              >
                {cta}
                <IconArrowRight className="transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5" />
              </Link>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-faint transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
                >
                  <IconGithub className="size-3.5" aria-hidden="true" />
                  {githubLabel(project.slug, t)}
                </a>
              ) : null}
            </div>
          </div>
          <LightboxTrigger
            images={images}
            projectName={project.name}
            className="group order-1 w-full cursor-zoom-in text-left lg:order-2"
          >
            <ProjectMedia
              src={project.media.hero}
              alt={project.media.heroAlt}
              fallback={project.media.heroType}
              title={project.name}
              className="aspect-[16/10] w-full border border-line transition-[border-color] duration-200 ease-[var(--ease-out-soft)] group-hover:border-accent group-focus-visible:border-accent"
            />
          </LightboxTrigger>
        </div>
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
      {project.github ? (
        <div className="border-t border-line px-6 py-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-faint transition-colors duration-200 hover:text-accent-strong focus-visible:text-accent-strong"
          >
            <IconGithub className="size-3.5" aria-hidden="true" />
            {githubLabel(project.slug, t)}
          </a>
        </div>
      ) : null}
    </article>
  )
}
