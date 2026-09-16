"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import type { SystemFlowStep } from "@/content/types"

export function SystemFlow({ steps }: { steps: SystemFlowStep[] }) {
  const [active, setActive] = useState(steps[0]?.id ?? null)
  const current = steps.find((step) => step.id === active) ?? steps[0]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <ol className="space-y-0">
        {steps.map((step, index) => {
          const selected = step.id === active
          return (
            <li key={step.id}>
              <button
                type="button"
                onMouseEnter={() => setActive(step.id)}
                onFocus={() => setActive(step.id)}
                onClick={() => setActive(step.id)}
                className={cn(
                  "flex w-full items-center gap-4 border px-4 py-3 text-left transition-colors duration-200",
                  selected ? "border-line bg-panel" : "border-transparent hover:bg-panel",
                )}
              >
                <span className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm text-ink">{step.title}</span>
              </button>
              {index < steps.length - 1 ? <div className="ml-8 h-3 w-px bg-line" /> : null}
            </li>
          )
        })}
      </ol>
      <aside className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <h3 className="text-xl text-ink">{current?.title}</h3>
        <p className="mt-3 text-sm leading-7 text-mute">{current?.explanation}</p>
      </aside>
    </div>
  )
}
