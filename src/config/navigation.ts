export const NAV_ITEMS = [
  { label: "Work", hash: "work", page: "/work" },
  { label: "About", hash: "about", page: "/about" },
  { label: "Writing", hash: "writing" },
  { label: "Contact", hash: "contact" },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
