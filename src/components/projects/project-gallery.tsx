"use client"

import { useState } from "react"
import { ProjectMedia } from "@/components/projects/project-media"
import { cn } from "@/lib/utils"
import type { ProjectGalleryItem } from "@/content/types"
import { useLocale } from "@/i18n/provider"

export function ProjectGallery({
  items,
  projectName,
}: {
  items: ProjectGalleryItem[]
  projectName: string
}) {
  const [active, setActive] = useState<ProjectGalleryItem | null>(null)
  const { t } = useLocale()
  const visible = items.filter((item) => Boolean(item.src))

  if (visible.length === 0) return null

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((item) => (
          <button
            key={item.alt}
            type="button"
            onClick={() => setActive(item)}
            className="text-left"
          >
            <ProjectMedia
              src={item.src}
              alt={item.alt}
              fallback={item.type}
              title={projectName}
              className="aspect-[16/10]"
            />
            <span className="mt-3 block text-sm text-mute">{item.alt}</span>
          </button>
        ))}
      </div>
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setActive(null)
          }}
        >
          <div
            className={cn("w-full max-w-4xl")}
            onClick={(event) => event.stopPropagation()}
          >
            <ProjectMedia
              src={active.src}
              alt={active.alt}
              fallback={active.type}
              title={projectName}
              className="aspect-[16/9]"
            />
            <button
              type="button"
              className="mt-4 text-sm text-mute hover:text-ink"
              onClick={() => setActive(null)}
            >
              {t.close}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
