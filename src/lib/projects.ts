import { CASE_STUDIES, PROJECTS } from "@/content/projects"
import type { Project } from "@/content/types"

export function getProject(slug: string): Project | undefined {
  return CASE_STUDIES.find((project) => project.slug === slug)
}

export function getFeaturedDecisions() {
  return PROJECTS.flatMap((project) => project.decisions ?? [])
    .filter((decision) => decision.featured)
    .slice(0, 3)
}

export function getVerifiedMetrics(project: Project) {
  return project.metrics?.filter((metric) => metric.verified) ?? []
}
