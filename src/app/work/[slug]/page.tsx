import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudy } from "@/components/projects/case-study"
import { CASE_STUDIES } from "@/content/projects"
import { getProject } from "@/lib/projects"
import { absoluteUrl } from "@/lib/seo"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  const ogImages = project.media.hero
    ? [
        {
          url: project.media.hero,
          width: 1600,
          height: 900,
          alt: project.media.heroAlt,
        },
      ]
    : undefined

  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — Misael Lima`,
      description: project.tagline,
      url: absoluteUrl(`/work/${project.slug}`),
      type: "article",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Misael Lima`,
      description: project.tagline,
      images: project.media.hero ? [project.media.hero] : undefined,
    },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return <CaseStudy project={project} />
}
