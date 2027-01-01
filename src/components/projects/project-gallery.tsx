"use client"

import { useRef, useState } from "react"
import { ImageLightbox, type LightboxImage } from "@/components/projects/image-lightbox"
import { ProjectMedia } from "@/components/projects/project-media"
import type { ProjectGalleryItem } from "@/content/types"
import { useLocale } from "@/i18n/provider"

export function ProjectGallery({
  items,
  projectName,
}: {
  items: ProjectGalleryItem[]
  projectName: string
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { t } = useLocale()
  const images: LightboxImage[] = items
    .filter((item): item is ProjectGalleryItem & { src: string } => Boolean(item.src))
    .map((item) => ({
      src: item.src,
      alt: item.alt,
      fallback: item.type,
    }))

  if (images.length === 0) return null

  return (
    <>
      <div className="grid items-start gap-4 md:grid-cols-2">
        {images.map((item, index) => (
          <button
            key={item.alt}
            type="button"
            aria-haspopup="dialog"
            aria-label={t.openImageFullscreen}
            onClick={(event) => {
              trigger.current = event.currentTarget
              setActiveIndex(index)
            }}
            className="group cursor-zoom-in text-left"
          >
            <ProjectMedia
              src={item.src}
              alt={item.alt}
              fallback={item.fallback ?? "dashboard"}
              title={projectName}
              className="aspect-[16/10]"
            />
            <span className="mt-3 block text-sm text-mute group-hover:text-ink group-focus-visible:text-ink">
              {item.alt}
            </span>
          </button>
        ))}
      </div>
      <ImageLightbox
        images={images}
        projectName={projectName}
        openIndex={activeIndex}
        onClose={() => {
          setActiveIndex(null)
          trigger.current?.focus({ preventScroll: true })
        }}
        onOpenIndexChange={setActiveIndex}
      />
    </>
  )
}
