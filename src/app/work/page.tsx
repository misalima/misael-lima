import type { Metadata } from "next"
import { WorkList } from "@/components/projects/work-list"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies for FélixHub, EduNex, and Memora: context, implementation status, and technical decisions.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <WorkList />
}
