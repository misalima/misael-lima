import type { Metadata } from "next"
import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { Experience } from "@/components/home/experience"

export const metadata: Metadata = {
  title: "About",
  description: "Software Engineer with a backend focus. Professional experience, background, and tools.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <Experience heading="h1" />
      <About />
      <Contact />
    </>
  )
}
