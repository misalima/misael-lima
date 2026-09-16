import type { Metadata } from "next"
import { WorkList } from "@/components/projects/work-list"

export const metadata: Metadata = {
  title: "Work",
  description: "Selected systems and engineering case studies by Misael Lima.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return <WorkList />
}
