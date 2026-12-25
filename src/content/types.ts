export const MATURITY = {
  REAL_WORLD: "IN USE",
  ACTIVE: "IN DEVELOPMENT",
  PERSONAL: "PERSONAL PROJECT",
  LEARNING: "LEARNING / EXPERIMENT",
} as const

export type Maturity = (typeof MATURITY)[keyof typeof MATURITY]

export type PlaceholderType =
  | "dashboard"
  | "architecture"
  | "code"
  | "product"
  | "mobile"
  | "analytics"

export interface ArchitectureNodeData {
  id: string
  label: string
  description?: string
  column?: number
  row?: number
}

export interface ArchitectureConnectionData {
  from: string
  to: string
}

export interface ArchitectureSection {
  caption?: string
  nodes: ArchitectureNodeData[]
  connections: ArchitectureConnectionData[]
}

export interface EngineeringDecision {
  id: string
  title: string
  projectSlug: string
  featured?: boolean
  homeSummary: string
  context: string
  decision: string
  alternatives: string[]
  tradeoffs: string[]
}

export interface Challenge {
  title: string
  description: string
}

export interface CodeSnippet {
  language: string
  filename?: string
  code: string
  caption?: string
}

export interface SystemFlowStep {
  id: string
  title: string
  explanation: string
}

export interface ProjectGalleryItem {
  src: string | null
  alt: string
  type: PlaceholderType
}

export interface Project {
  slug: string
  name: string
  tagline: string
  description: string
  problem: string
  solution: string
  context: string
  ownership: string
  status: string
  cardStatus?: string
  entryPoint?: string
  statusUpdated?: string
  role?: string[]
  stack: string[]
  categories: string[]
  maturity: Maturity
  github?: string
  institutionalSite?: string
  live?: string
  timeline?: string
  featured: boolean
  placeholder?: boolean
  media: {
    hero: string | null
    heroAlt: string
    heroType: PlaceholderType
    gallery: ProjectGalleryItem[]
  }
  architecture?: ArchitectureSection
  decisions?: EngineeringDecision[]
  challenges?: Challenge[]
  productionConcerns?: Challenge[]
  lessons?: string[]
  snippets?: CodeSnippet[]
  flow?: SystemFlowStep[]
  metrics?: Array<{
    label: string
    value: string
    verified: boolean
  }>
}
