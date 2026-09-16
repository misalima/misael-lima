import Link from "next/link"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "secondary" | "ghost"

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-canvas hover:bg-ink/90 border-transparent",
  secondary:
    "border-line bg-transparent text-ink hover:border-ink/40 hover:bg-panel",
  ghost: "border-transparent text-mute hover:text-ink",
}

const shared =
    "inline-flex items-center justify-center gap-2 rounded border px-3.5 py-2 text-sm transition-colors duration-200"

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: ButtonVariant
  external?: boolean
  className?: string
}) {
  const classes = cn(shared, variants[variant], className)

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
