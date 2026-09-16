import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { Education } from "@/components/home/education"
import { Experience } from "@/components/home/experience"
import { Hero } from "@/components/home/hero"
import { SelectedWork } from "@/components/home/selected-work"
import { Writing } from "@/components/home/writing"

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Education />
      <Writing />
      <About />
      <Contact />
    </>
  )
}
