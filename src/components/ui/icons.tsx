import { TbArrowDown, TbArrowRight, TbArrowUp, TbArrowUpRight, TbBrandGithub, TbBrandInstagram, TbBrandLinkedin, TbBrandWhatsapp, TbMail, TbMenu2, TbX } from "react-icons/tb"
import { cn } from "@/lib/utils"

const chrome = "size-3.5 shrink-0"

export function IconMail({ className }: { className?: string }) {
  return <TbMail className={cn(chrome, className)} aria-hidden="true" />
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
