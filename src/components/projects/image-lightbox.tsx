"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { ProjectMedia } from "@/components/projects/project-media"
import { IconClose } from "@/components/ui/icons"
import type { PlaceholderType } from "@/content/types"
import { useLocale } from "@/i18n/provider"

export type LightboxImage = {
  src: string
  alt: string
  fallback?: PlaceholderType
}

export function ImageLightbox({
  images,
  projectName,
  openIndex,
  onClose,
  onOpenIndexChange,
}: {
  images: LightboxImage[]
  projectName: string
  openIndex: number | null
  onClose: () => void
  onOpenIndexChange?: (index: number) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { t } = useLocale()
  const active = openIndex === null ? null : images[openIndex]
  const canNavigate = images.length > 1
  const isOpen = Boolean(active)

  function move(direction: -1 | 1) {
    if (openIndex === null || !canNavigate) return
    const next = (openIndex + direction + images.length) % images.length
    onOpenIndexChange?.(next)
  }

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    if (isOpen && !element.open) element.showModal()
    if (!isOpen && element.open) element.close()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      className="image-lightbox-dialog fixed inset-0 z-50 m-0 hidden h-dvh max-h-none w-screen max-w-none flex-col border-0 bg-transparent p-0 text-ink open:flex backdrop:bg-black/90"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
        event.preventDefault()
        move(event.key === "ArrowLeft" ? -1 : 1)
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="flex min-h-0 flex-1 flex-col"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <h2 id={titleId} className="min-w-0 truncate text-sm text-white/85 sm:text-base">
            {active?.alt ?? projectName}
          </h2>
          <button
            type="button"
            aria-label={t.close}
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-white/25 text-white/85 transition-colors hover:border-white/50 hover:text-white"
            onClick={onClose}
          >
            <IconClose />
          </button>
        </div>
        <div
          className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center px-4 pb-4 sm:px-6 sm:pb-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          {active ? (
            <ProjectMedia
              key={active.src}
              src={active.src}
              alt={active.alt}
              fallback={active.fallback ?? "dashboard"}
              title={projectName}
              fit="center"
              className="h-full max-h-[min(80dvh,54rem)] w-full"
            />
          ) : null}
        </div>
        {canNavigate && openIndex !== null ? (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-4 pb-4 text-sm sm:px-6">
            <button
              type="button"
              className="min-h-11 cursor-pointer border border-white/25 px-3 text-white/85 hover:border-white/50 hover:text-white"
              onClick={() => move(-1)}
            >
              {t.previousImage}
            </button>
            <span role="status" aria-atomic="true" className="text-white/60 tabular-nums">
              {openIndex + 1} / {images.length}
              <span className="sr-only">. {active?.alt}</span>
            </span>
            <button
              type="button"
              className="min-h-11 cursor-pointer border border-white/25 px-3 text-white/85 hover:border-white/50 hover:text-white"
              onClick={() => move(1)}
            >
              {t.nextImage}
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  )
}

export function LightboxTrigger({
  images,
  index = 0,
  projectName,
  className,
  children,
}: {
  images: LightboxImage[]
  index?: number
  projectName: string
  className?: string
  children: React.ReactNode
}) {
  const { t } = useLocale()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (images.length === 0) {
    return <div className={className}>{children}</div>
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t.openImageFullscreen}
        className={className}
        onClick={() => setOpenIndex(index)}
      >
        {children}
      </button>
      <ImageLightbox
        images={images}
        projectName={projectName}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onOpenIndexChange={setOpenIndex}
      />
    </>
  )
}
