"use client"

import { ProjectCard } from "@/components/projects/project-card"
import { Section, SectionHeading } from "@/components/layout/section"
import { localizedProjects } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function SelectedWork() {
  const { locale, t } = useLocale()
  const projects = localizedProjects(locale).filter((project) => project.featured)

  return (
    <Section id="work" className="pt-14 pb-16 sm:pt-16 sm:pb-20">
      <SectionHeading title={t.selectedWork} description={t.selectedWorkDescription} />
      <div className="mt-8 border-t border-line">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            layout={project.slug === "edunex" ? "system" : "product"}
          />
        ))}
      </div>
    </Section>
  )
}
