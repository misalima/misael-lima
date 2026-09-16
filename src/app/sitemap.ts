import type { MetadataRoute } from "next"
import { SITE } from "@/config/site"
import { CASE_STUDIES } from "@/content/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about"].map((path) => ({
    url: `${SITE.url}${path || "/"}`,
    lastModified: new Date(),
  }))

  const projects = CASE_STUDIES.map((project) => ({
    url: `${SITE.url}/work/${project.slug}`,
    lastModified: new Date(),
  }))

  return [...pages, ...projects]
}
