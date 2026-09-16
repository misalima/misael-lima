"use client"

import { ProjectCard } from "@/components/projects/project-card"
import { Section, SectionHeading } from "@/components/layout/section"
import { localizedProjects } from "@/i18n/localize"
import { useLocale } from "@/i18n/provider"

export function WorkList() {
  const { locale, t } = useLocale()
  const projects = localizedProjects(locale).filter((project) => !project.placeholder)

  return (
    <Section>
      <SectionHeading as="h1" title={t.caseStudies} description={t.caseStudiesDescription} />
      <div className="mt-8 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}
