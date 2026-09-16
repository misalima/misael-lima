import Link from "next/link"

export function SiteMark() {
  return (
    <Link
      href="/"
      aria-label="misaellima.com"
      className="group inline-flex shrink-0 items-baseline select-none leading-none"
    >
      <span className="text-[0.9375rem] font-medium tracking-[-0.045em] text-ink">misaellima</span>
      <span
        className="mx-[0.15em] mb-[0.17em] inline-block size-[0.34em] rounded-full bg-accent transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-125"
        aria-hidden="true"
      />
      <span className="text-[0.9375rem] font-medium tracking-[-0.045em] text-accent">com</span>
    </Link>
  )
}
