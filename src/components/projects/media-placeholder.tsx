import { cn } from "@/lib/utils"
import type { PlaceholderType } from "@/content/types"

function BrowserFrame({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="h-full min-w-0 overflow-hidden border border-line bg-panel">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="ml-0 flex-1 truncate bg-canvas px-2 py-1 font-mono text-[10px] text-faint">
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}

function DashboardPlaceholder({ title }: { title: string }) {
  return (
    <BrowserFrame title={title}>
      <div className="grid h-[calc(100%-2.5rem)] min-w-0 grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[88px_minmax(0,1fr)]">
        <aside className="space-y-2 border-r border-line p-3">
          <div className="h-6 bg-line" />
          <div className="h-3 w-10 bg-line/80" />
          <div className="h-3 w-12 bg-line/70" />
          <div className="h-3 w-8 bg-line/60" />
        </aside>
        <div className="flex min-w-0 flex-col gap-3 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-faint">{title}</p>
            <div className="h-2 w-16 bg-line" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {["Students", "Classes", "Follow-up"].map((label) => (
              <div key={label} className="border border-line bg-canvas p-2 last:hidden sm:last:block">
                <div className="h-1.5 w-10 bg-line" />
                <div className="mt-2 h-4 w-8 bg-ink/20" />
                <p className="mt-2 text-[9px] text-faint">{label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 border border-line bg-canvas px-3 py-2">
            {[40, 65, 45, 80, 55, 72, 50].map((height, index) => (
              <div
                key={index}
                className="flex-1 bg-ink/25"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="hidden space-y-1.5 sm:block">
            {[100, 86, 72].map((width) => (
              <div key={width} className="h-2 bg-line" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

function ArchitecturePlaceholder({ title }: { title: string }) {
  const nodes = ["Next.js", "API", "Core", "PostgreSQL"]
  return (
    <div className="flex h-full min-h-[260px] w-full flex-col justify-center gap-3 border border-line bg-canvas p-6">
      <p className="text-[10px] text-faint">{title}</p>
      {nodes.map((node, index) => (
        <div key={node} className="flex flex-col items-center">
          <div className="w-full max-w-[220px] border border-line bg-canvas px-3 py-2 text-center text-xs text-ink">
            {node}
          </div>
          {index < nodes.length - 1 ? <div className="h-3 w-px bg-line" /> : null}
        </div>
      ))}
    </div>
  )
}

function CodePlaceholder({ title }: { title: string }) {
  return (
    <div className="h-full border border-line bg-panel p-5 font-mono text-[11px] leading-6 text-mute">
      <p className="text-ink/70">{`// ${title}`}</p>
      <p>
        <span className="text-faint">type</span> Analyzer <span className="text-faint">interface</span> {"{"}
      </p>
      <p className="pl-4">Analyze(ctx, input) (Result, error)</p>
      <p>{"}"}</p>
      <div className="mt-4 space-y-2">
        <div className="h-2 w-5/6 bg-line" />
        <div className="h-2 w-2/3 bg-line" />
        <div className="h-2 w-3/4 bg-line" />
      </div>
    </div>
  )
}

function ProductPlaceholder({ title }: { title: string }) {
  return (
    <BrowserFrame title={title}>
      <div className="grid h-[calc(100%-2.5rem)] gap-3 p-4">
        <div className="flex items-center justify-between">
          <div className="h-3 w-28 bg-line" />
          <div className="h-7 w-20 bg-ink/15" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-3">
          <div className="border border-line bg-canvas" />
          <div className="space-y-2">
            <div className="h-24 border border-line bg-canvas" />
            <div className="h-24 border border-line bg-canvas" />
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

function MobilePlaceholder({ title }: { title: string }) {
  return (
    <div className="mx-auto flex h-full max-w-[220px] flex-col border border-line bg-panel p-3">
      <div className="mx-auto mb-3 h-1 w-12 bg-line" />
      <p className="mb-3 text-[10px] text-faint">{title}</p>
      <div className="flex-1 space-y-2">
        <div className="h-24 bg-canvas" />
        <div className="h-10 bg-canvas" />
        <div className="h-10 bg-canvas" />
      </div>
    </div>
  )
}

function AnalyticsPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex h-full flex-col gap-4 border border-line bg-panel p-5">
      <p className="text-[10px] text-faint">{title}</p>
      <div className="grid flex-1 grid-cols-2 gap-3">
        <div className="flex items-end gap-1.5 border border-line bg-canvas p-3">
          {[30, 50, 40, 75, 60].map((height, index) => (
            <div key={index} className="flex-1 bg-ink/25" style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="grid grid-rows-3 gap-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="border border-line bg-canvas" />
          ))}
        </div>
      </div>
    </div>
  )
}

const placeholders: Record<PlaceholderType, (title: string) => React.ReactNode> = {
  dashboard: (title) => <DashboardPlaceholder title={title} />,
  architecture: (title) => <ArchitecturePlaceholder title={title} />,
  code: (title) => <CodePlaceholder title={title} />,
  product: (title) => <ProductPlaceholder title={title} />,
  mobile: (title) => <MobilePlaceholder title={title} />,
  analytics: (title) => <AnalyticsPlaceholder title={title} />,
}

export function MediaPlaceholder({
  type,
  title,
  className,
}: {
  type: PlaceholderType
  title: string
  className?: string
}) {
  return <div className={cn("h-full w-full min-w-0", className)}>{placeholders[type](title)}</div>
}
