import type { Metadata } from "next"
import { WorkList } from "@/components/projects/work-list"

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies: school software and a Go backend, with implementation status and technical decisions.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <WorkList />
}
