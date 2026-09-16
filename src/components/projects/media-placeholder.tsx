import { cn } from "@/lib/utils"
import type { PlaceholderType } from "@/content/types"

function DashboardSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" aria-hidden="true" className={className}>
      <rect x="24" y="28" width="272" height="144" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M24 52h272" stroke="currentColor" strokeOpacity="0.28" />
      <rect x="40" y="68" width="96" height="56" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="152" y="68" width="128" height="20" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="152" y="100" width="128" height="20" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="152" y="132" width="88" height="20" stroke="currentColor" strokeOpacity="0.3" />
    </svg>
  )
}

function ArchitectureSketch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" aria-hidden="true" className={className}>
      <rect x="28" y="84" width="72" height="32" stroke="currentColor" strokeOpacity="0.5" />
      <rect x="124" y="84" width="72" height="32" stroke="currentColor" strokeOpacity="0.55" />
      <rect x="220" y="52" width="72" height="32" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="220" y="116" width="72" height="32" stroke="currentColor" strokeOpacity="0.4" />
      <path
        d="M100 100h24M196 100h24M260 84v32"
        stroke="currentColor"
        strokeOpacity="0.55"
        markerEnd="url(#arrow)"
      />
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3" fill="currentColor" fillOpacity="0.55" />
        </marker>
      </defs>
    </svg>
  )
}

export function MediaPlaceholder({
  title,
  label,
  variant = "dashboard",
  className,
}: {
  title: string
  label: string
  variant?: PlaceholderType
  className?: string
}) {
  const Sketch = variant === "architecture" || variant === "code" ? ArchitectureSketch : DashboardSketch

  return (
    <div
      className={cn(
        "relative flex h-full w-full min-w-0 flex-col justify-end overflow-hidden bg-panel px-4 py-3",
        className,
      )}
    >
      <Sketch className="pointer-events-none absolute inset-0 m-auto h-[78%] w-[86%] text-accent" />
      <p className="relative text-xs text-faint">{title}</p>
      <p className="relative mt-1 text-sm text-mute">{label}</p>
    </div>
  )
}
