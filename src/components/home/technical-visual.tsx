"use client"

import { useLocale } from "@/i18n/provider"

export function TechnicalVisualPlaceholder() {
  const { t } = useLocale()

  return (
    <div aria-hidden="true" className="flex flex-col lg:pt-8">
      {t.layers.map((layer: { label: string; note: string }, index: number) => (
        <div key={layer.label} className="flex w-full flex-col">
          <div className="border-t border-line py-3.5">
            <p className="text-sm text-ink">{layer.label}</p>
            <p className="mt-1 text-xs text-faint">{layer.note}</p>
          </div>
          {index === t.layers.length - 1 ? <div className="border-b border-line" /> : null}
        </div>
      ))}
    </div>
  )
}
