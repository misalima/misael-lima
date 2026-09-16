import { cn } from "@/lib/utils"

export function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  )
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-12 sm:py-16", className)}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-base leading-7 text-mute">{description}</p> : null}
    </div>
  )
}
