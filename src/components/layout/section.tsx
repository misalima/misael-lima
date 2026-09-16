import { cn } from "@/lib/utils"

export function Container({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div id={id} className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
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
    <section id={id} className={cn("py-16 sm:py-20", className)}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({
  title,
  description,
  as: Tag = "h2",
}: {
  title: string
  description?: string
  as?: "h1" | "h2"
}) {
  return (
    <div className="max-w-2xl">
      <Tag className="text-3xl text-ink sm:text-4xl">{title}</Tag>
      {description ? <p className="mt-3 text-base leading-7 text-mute">{description}</p> : null}
    </div>
  )
}
