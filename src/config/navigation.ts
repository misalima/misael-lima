export const NAV_ITEMS = [
  { label: "Projects", hash: "work", page: "/work" },
  { label: "Experience", hash: "experience" },
  { label: "Education", hash: "education" },
  { label: "Blog", hash: "writing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
