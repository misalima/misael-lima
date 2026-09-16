import type { IconType } from "react-icons"
import {
  SiDocker,
  SiGo,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTypescript,
} from "react-icons/si"
import { TbBinaryTree2, TbSparkles } from "react-icons/tb"

const TECH_ICONS: Record<string, IconType> = {
  Go: SiGo,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Supabase: SiSupabase,
  Docker: SiDocker,
  "LLM integration": TbSparkles,
  RAG: TbBinaryTree2,
}

export function techIcon(name: string): IconType | null {
  return TECH_ICONS[name] ?? null
}
