import { ARTICLES } from "@/content/articles"
import { PROFILE, TECHNOLOGIES } from "@/content/profile"
import { FEATURED_PROJECTS, CASE_STUDIES, PROJECTS, orderProjects } from "@/content/projects"
import type { Project } from "@/content/types"
import type { Locale } from "@/i18n/config"
import { ARTICLE_COPY, EXPERIENCE_COPY, EDUCATION_COPY, PROFILE_COPY, ui } from "@/i18n/copy"
import { PROJECTS_PT } from "@/i18n/projects-pt"

function applyLabels(project: Project, locale: Locale): Project {
  const copy = ui(locale)
  return {
    ...project,
    role: project.role?.map((item) => copy.roles[item as keyof typeof copy.roles] ?? item),
    categories: project.categories.map(
      (item) => copy.categories[item as keyof typeof copy.categories] ?? item,
    ),
  }
}

export function localizeProject(project: Project, locale: Locale): Project {
  const labeled = applyLabels(project, locale)
  if (locale === "en") return labeled
  const overlay = PROJECTS_PT[project.slug]
  if (!overlay) return labeled

  return {
    ...labeled,
    tagline: overlay.tagline,
    description: overlay.description,
    context: overlay.context,
    problem: overlay.problem,
    solution: overlay.solution,
    ownership: overlay.ownership,
    status: overlay.status,
    cardStatus: overlay.cardStatus ?? project.cardStatus,
    entryPoint: overlay.entryPoint ?? project.entryPoint,
    lessons: overlay.lessons ?? project.lessons,
    media: {
      ...project.media,
      heroAlt: overlay.heroAlt ?? project.media.heroAlt,
      gallery: project.media.gallery.map((item, index) => ({
        ...item,
        alt: overlay.galleryAlts?.[index] ?? item.alt,
      })),
    },
    architecture: project.architecture
      ? {
          ...project.architecture,
          caption: overlay.architectureCaption ?? project.architecture.caption,
          nodes: project.architecture.nodes.map((node) => ({
            ...node,
            description: overlay.nodeNotes?.[node.id] ?? node.description,
          })),
        }
      : undefined,
    decisions: project.decisions?.map((decision) => {
      const translated = overlay.decisions?.[decision.id]
      return translated ? { ...decision, ...translated } : decision
    }),
    challenges: overlay.challenges ?? project.challenges,
    productionConcerns: overlay.productionConcerns ?? project.productionConcerns,
    snippets: project.snippets?.map((snippet, index) => ({
      ...snippet,
      caption: overlay.snippetCaptions?.[index] ?? snippet.caption,
    })),
    flow: project.flow?.map((step, index) => ({
      ...step,
      title: overlay.flow?.[index]?.title ?? step.title,
      explanation: overlay.flow?.[index]?.explanation ?? step.explanation,
    })),
  }
}

export function localizedProjects(locale: Locale) {
  return orderProjects(PROJECTS).map((project) => localizeProject(project, locale))
}

export function localizedFeaturedProjects(locale: Locale) {
  return FEATURED_PROJECTS.map((project) => localizeProject(project, locale))
}

export function localizedCaseStudies(locale: Locale) {
  return CASE_STUDIES.map((project) => localizeProject(project, locale))
}

export function localizedProfile(locale: Locale) {
  const copy = PROFILE_COPY[locale]
  const labels = ui(locale)
  return {
    ...PROFILE,
    eyebrow: labels.eyebrow,
    headline: labels.headline,
    summary: labels.summary,
    about: copy.about,
    technologies: Object.fromEntries(
      Object.entries(TECHNOLOGIES).map(([group, items]) => [
        labels.techGroups[group as keyof typeof labels.techGroups] ?? group,
        items,
      ]),
    ),
  }
}

export function localizedExperience(locale: Locale) {
  return EXPERIENCE_COPY[locale]
}

export function localizedEducation(locale: Locale) {
  return EDUCATION_COPY[locale]
}

export function localizedArticles(locale: Locale) {
  const descriptions = ARTICLE_COPY[locale]
  return ARTICLES.map((article, index) => ({
    ...article,
    description: descriptions[index]?.description ?? article.description,
  }))
}

export function formatCategoryLabel(value: string, locale: Locale) {
  const labels = ui(locale).categories
  if (value in labels) return labels[value as keyof typeof labels]
  return value
}

