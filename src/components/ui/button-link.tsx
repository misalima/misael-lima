import Link from "next/link"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "secondary" | "ghost"

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent font-semibold text-accent-ink hover:bg-accent-strong border-transparent",
  secondary: "border-line bg-transparent text-ink hover:border-ink/35 hover:bg-panel",
  ghost: "border-transparent text-mute hover:text-ink",
}

const shared =
  "inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm transition-colors duration-200 ease-[var(--ease-out-soft)]"

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  download = false,
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: ButtonVariant
  external?: boolean
  download?: boolean | string
  className?: string
}) {
  const classes = cn(shared, variants[variant], className)

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  if (download) {
    return (
      <a
        href={href}
        className={classes}
        download={download === true ? true : download}
      >
        {children}
      </a>
    )
  }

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
