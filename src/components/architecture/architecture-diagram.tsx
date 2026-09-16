"use client"

import { useId, useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import type { ArchitectureConnectionData, ArchitectureNodeData } from "@/content/types"

const NODE_W = 168
const NODE_H = 64
const GAP_X = 40
const GAP_Y = 36
const PAD = 24

type Point = { x: number; y: number; left: number; top: number; width: number; height: number }

function desktopPoint(node: ArchitectureNodeData): Point {
  const col = node.column ?? 0
  const row = node.row ?? 0
  const left = PAD + col * (NODE_W + GAP_X)
  const top = PAD + row * (NODE_H + GAP_Y)
  return {
    left,
    top,
    width: NODE_W,
    height: NODE_H,
    x: left + NODE_W / 2,
    y: top + NODE_H / 2,
  }
}

function mobilePoint(index: number, width = 260): Point {
  const left = (320 - width) / 2
  const top = PAD + index * (NODE_H + GAP_Y)
  return {
    left,
    top,
    width,
    height: NODE_H,
    x: 160,
    y: top + NODE_H / 2,
  }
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
  const markerId = useId()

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

  const columns = Math.max(...nodes.map((node) => (node.column ?? 0) + 1), 1)
  const rows = Math.max(...nodes.map((node) => (node.row ?? 0) + 1), 1)
  const desktopWidth = PAD * 2 + columns * NODE_W + Math.max(0, columns - 1) * GAP_X
  const desktopHeight = PAD * 2 + rows * NODE_H + Math.max(0, rows - 1) * GAP_Y

  const verticalOrder = useMemo(
    () =>
      [...nodes].sort(
        (a, b) => (a.row ?? 0) - (b.row ?? 0) || (a.column ?? 0) - (b.column ?? 0),
      ),
    [nodes],
  )
  const mobileHeight = PAD * 2 + verticalOrder.length * NODE_H + Math.max(0, verticalOrder.length - 1) * GAP_Y

  return (
    <figure className="min-w-0 overflow-hidden border border-line bg-panel p-4 sm:p-6">
      <div className="relative mx-auto hidden sm:block" style={{ width: desktopWidth, height: desktopHeight }}>
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${desktopWidth} ${desktopHeight}`}
          role="img"
          aria-label={caption ?? "Architecture diagram"}
        >
          <defs>
            <marker id={`${markerId}-d`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0l6 3-6 3z" className="fill-faint" />
            </marker>
            <marker id={`${markerId}-a`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0l6 3-6 3z" className="fill-accent" />
            </marker>
          </defs>
          {connections.map((connection) => {
            const from = nodes.find((node) => node.id === connection.from)
            const to = nodes.find((node) => node.id === connection.to)
            if (!from || !to) return null
            const a = desktopPoint(from)
            const b = desktopPoint(to)
            const active =
              hovered !== null && (connection.from === hovered || connection.to === hovered)
            const muted = hovered !== null && !active
            return (
              <line
                key={`${connection.from}-${connection.to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={cn(active ? "stroke-accent" : "stroke-faint", muted && "opacity-35")}
                strokeWidth={active ? 1.5 : 1}
                markerEnd={`url(#${active ? `${markerId}-a` : `${markerId}-d`})`}
              />
            )
          })}
        </svg>
        {nodes.map((node) => {
          const pos = desktopPoint(node)
          const active = hovered === node.id
          const connected = hovered !== null && related.has(node.id)
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(node.id)}
              onBlur={() => setHovered(null)}
              style={{ left: pos.left, top: pos.top, width: pos.width }}
              className={cn(
                "absolute border bg-canvas px-3 py-2.5 text-left transition-[border-color] duration-150",
                active ? "border-accent" : "border-line",
                hovered !== null && !connected && "opacity-80",
              )}
            >
              <span className="block text-sm text-ink">{node.label}</span>
              {node.description ? (
                <span className="mt-1 block text-xs text-mute">{node.description}</span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="relative mx-auto sm:hidden" style={{ width: 320, height: mobileHeight }}>
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 320 ${mobileHeight}`}
          role="img"
          aria-label={caption ?? "Architecture diagram"}
        >
          <defs>
            <marker id={`${markerId}-m`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0 0l6 3-6 3z" className="fill-faint" />
            </marker>
          </defs>
          {connections.map((connection) => {
            const fromIndex = verticalOrder.findIndex((node) => node.id === connection.from)
            const toIndex = verticalOrder.findIndex((node) => node.id === connection.to)
            if (fromIndex < 0 || toIndex < 0) return null
            const a = mobilePoint(fromIndex)
            const b = mobilePoint(toIndex)
            return (
              <line
                key={`m-${connection.from}-${connection.to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-faint"
                strokeWidth={1}
                markerEnd={`url(#${markerId}-m)`}
              />
            )
          })}
        </svg>
        {verticalOrder.map((node, index) => {
          const pos = mobilePoint(index)
          const active = hovered === node.id
          return (
            <button
              key={node.id}
              type="button"
              onFocus={() => setHovered(node.id)}
              onBlur={() => setHovered(null)}
              style={{ left: pos.left, top: pos.top, width: pos.width }}
              className={cn(
                "absolute border bg-canvas px-3 py-2.5 text-left transition-[border-color] duration-150",
                active ? "border-accent" : "border-line",
              )}
            >
              <span className="block text-sm text-ink">{node.label}</span>
              {node.description ? (
                <span className="mt-1 block text-xs text-mute">{node.description}</span>
              ) : null}
            </button>
          )
        })}
      </div>

      {caption ? <figcaption className="mt-5 text-sm leading-6 text-mute">{caption}</figcaption> : null}
    </figure>
  )
}
