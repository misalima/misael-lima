import { TbArrowDown, TbArrowRight, TbArrowUp, TbArrowUpRight, TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandWhatsapp, TbDownload, TbMail, TbMenu2, TbX } from "react-icons/tb"
import { cn } from "@/lib/utils"

const chrome = "size-3.5 shrink-0"

export function IconMail({ className }: { className?: string }) {
  return <TbMail className={cn(chrome, className)} aria-hidden="true" />
}

export function IconDownload({ className }: { className?: string }) {
  return <TbDownload className={cn(chrome, className)} aria-hidden="true" />
}

export function IconGithub({ className }: { className?: string }) {
  return <TbBrandGithub className={cn(chrome, className)} aria-hidden="true" />
}

export function IconLinkedin({ className }: { className?: string }) {
  return <TbBrandLinkedin className={cn(chrome, className)} aria-hidden="true" />
}

export function IconInstagram({ className }: { className?: string }) {
  return <TbBrandInstagram className={cn(chrome, className)} aria-hidden="true" />
}

export function IconWhatsapp({ className }: { className?: string }) {
  return <TbBrandWhatsapp className={cn(chrome, className)} aria-hidden="true" />
}

export function IconMenu({ className }: { className?: string }) {
  return <TbMenu2 className={cn(chrome, className)} aria-hidden="true" />
}

export function IconClose({ className }: { className?: string }) {
  return <TbX className={cn(chrome, className)} aria-hidden="true" />
}

export function IconArrowRight({ className }: { className?: string }) {
  return <TbArrowRight className={cn(chrome, className)} aria-hidden="true" />
}

export function IconArrowUpRight({ className }: { className?: string }) {
  return <TbArrowUpRight className={cn(chrome, className)} aria-hidden="true" />
}

export function IconArrowDown({ className }: { className?: string }) {
  return <TbArrowDown className={cn(chrome, className)} aria-hidden="true" />
}

export function IconArrowUp({ className }: { className?: string }) {
  return <TbArrowUp className={cn(chrome, className)} aria-hidden="true" />
}

export function IconBrazilFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 15"
      className={cn("h-2.5 w-[15px] shrink-0 text-faint", className)}
      aria-hidden="true"
    >
      <rect
        x="0.6"
        y="0.6"
        width="20.8"
        height="13.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M11 2.1 19.6 7.5 11 12.9 2.4 7.5Z" fill="currentColor" />
      <circle cx="11" cy="7.5" r="2.35" fill="var(--color-canvas)" />
    </svg>
  )
}

export function IconUsFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 15"
      className={cn("h-2.5 w-[15px] shrink-0 text-faint", className)}
      aria-hidden="true"
    >
      <rect
        x="0.6"
        y="0.6"
        width="20.8"
        height="13.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M1.2 3.5h19.6M1.2 6.2h19.6M1.2 8.9h19.6M1.2 11.6h19.6"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <rect x="1.2" y="1.2" width="8.2" height="6.4" fill="currentColor" />
    </svg>
  )
}
