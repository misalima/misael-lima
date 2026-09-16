import type { Metadata } from "next"
import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { Experience } from "@/components/home/experience"

export const metadata: Metadata = {
  title: "About",
  description:
    "Brazilian software engineer focused on backend systems, architecture and applied AI.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <Contact />
    </>
  )
}
