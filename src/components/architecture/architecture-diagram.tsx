"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import type { ArchitectureConnectionData, ArchitectureNodeData } from "@/content/types"

export function ArchitectureNode({
  label,
  description,
  active,
  dimmed,
  onFocus,
  onBlur,
}: {
  id?: string
  label: string
  description?: string
  active?: boolean
  dimmed?: boolean
  onFocus?: () => void
  onBlur?: () => void
}) {
  return (
    <button
      type="button"
      onMouseEnter={onFocus}
      onMouseLeave={onBlur}
      onFocus={onFocus}
      onBlur={onBlur}
      className={cn(
        "w-full max-w-[220px] border px-4 py-3 text-left transition-colors duration-200",
        active ? "border-ink bg-panel text-ink" : "border-line bg-canvas text-ink",
        dimmed && "opacity-40",
      )}
    >
      <span className="block text-sm">{label}</span>
      {description ? <span className="mt-1 block text-xs text-mute">{description}</span> : null}
    </button>
  )
}

export function ArchitectureConnection() {
  return <div className="h-6 w-px bg-line" />
}

export function ArchitectureDiagram({
  nodes,
  connections,
  caption,
}: {
  nodes: ArchitectureNodeData[]
  connections: ArchitectureConnectionData[]
  caption?: string
}) {
  const [hovered, setHovered] = useState<string | null>(null)

  const related = useMemo(() => {
    if (!hovered) return new Set<string>()
    const ids = new Set<string>([hovered])
    connections.forEach((connection) => {
      if (connection.from === hovered || connection.to === hovered) {
        ids.add(connection.from)
        ids.add(connection.to)
      }
    })
    return ids
  }, [connections, hovered])

  const rows = useMemo(() => {
    const grouped = new Map<number, ArchitectureNodeData[]>()
    nodes.forEach((node) => {
      const row = node.row ?? 0
      grouped.set(row, [...(grouped.get(row) ?? []), node])
    })
    return [...grouped.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([, rowNodes]) => rowNodes.sort((a, b) => (a.column ?? 0) - (b.column ?? 0)))
  }, [nodes])

  return (
    <figure className="min-w-0 overflow-hidden border border-line bg-panel p-6 sm:p-8">
      <div className="flex flex-col items-center">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-full flex-col items-center">
            <div className="flex w-full flex-wrap justify-center gap-3">
              {row.map((node) => (
                <ArchitectureNode
                  key={node.id}
                  id={node.id}
                  label={node.label}
                  description={node.description}
                  active={hovered === node.id}
                  dimmed={hovered !== null && !related.has(node.id)}
                  onFocus={() => setHovered(node.id)}
                  onBlur={() => setHovered(null)}
                />
              ))}
            </div>
            {rowIndex < rows.length - 1 ? (
              <div className="flex justify-center py-1">
                <ArchitectureConnection />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {caption ? <figcaption className="mt-6 text-sm leading-6 text-mute">{caption}</figcaption> : null}
    </figure>
  )
}
