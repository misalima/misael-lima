import { About } from "@/components/home/about"
import { Contact } from "@/components/home/contact"
import { EngineeringDecisions } from "@/components/home/engineering-decisions"
import { EngineeringFocus } from "@/components/home/engineering-focus"
import { Experience } from "@/components/home/experience"
import { Hero } from "@/components/home/hero"
import { SelectedWork } from "@/components/home/selected-work"
import { Writing } from "@/components/home/writing"
import { HashScroller } from "@/components/ui/hash-scroller"

export default function HomePage() {
  return (
    <>
      <HashScroller />
      <Hero />
      <SelectedWork />
      <EngineeringFocus />
      <EngineeringDecisions />
      <Experience />
      <Writing />
      <About />
      <Contact />
    </>
  )
}
