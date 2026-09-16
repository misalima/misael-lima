import { SITE } from "@/config/site"

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return new URL(normalized, SITE.url).toString()
}
