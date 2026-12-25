"use client"

import { useId, useLayoutEffect, useRef, useState } from "react"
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
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const { t } = useLocale()
  const visible = items.filter((item) => Boolean(item.src))
  const active = activeIndex === null ? null : visible[activeIndex]
  const canNavigate = visible.length > 1
  const isOpen = Boolean(active)

  function move(direction: -1 | 1) {
    setActiveIndex((index) => index === null ? null : (index + direction + visible.length) % visible.length)
  }

  useLayoutEffect(() => {
    const element = dialog.current
    if (isOpen && element && !element.open) element.showModal()
  }, [isOpen])

  if (visible.length === 0) return null

  return (
    <>
      <div className="grid items-start gap-4 md:grid-cols-2">
        {visible.map((item, index) => (
          <button
            key={item.alt}
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              trigger.current = event.currentTarget
              setActiveIndex(index)
            }}
            className="group cursor-pointer text-left"
          >
            <ProjectMedia
              src={item.src}
              alt={item.alt}
              fallback={item.type}
              title={projectName}
              className="aspect-[16/10]"
            />
            <span className="mt-3 block text-sm text-mute group-hover:text-ink group-focus-visible:text-ink">{item.alt}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="project-gallery-dialog fixed inset-0 m-auto h-[min(calc(100dvh_-_2rem),calc(62.5vw_+_9rem),54rem)] max-h-none w-[calc(100%_-_2rem)] max-w-6xl flex-col overflow-auto overscroll-contain border border-line bg-canvas p-3 text-ink backdrop:bg-black/80 open:flex sm:p-4"
        onClose={() => {
          setActiveIndex(null)
          trigger.current?.focus({ preventScroll: true })
        }}
        onKeyDown={(event) => {
          if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
          event.preventDefault()
          move(event.key === "ArrowLeft" ? -1 : 1)
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (
            event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom
          ) {
            event.currentTarget.close()
          }
        }}
      >
        <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
          <h2 id={titleId} className="text-base">{active?.alt ?? projectName}</h2>
          <button
            type="button"
            className="min-h-11 shrink-0 cursor-pointer border border-line px-3 text-sm text-mute hover:text-ink"
            onClick={() => dialog.current?.close()}
          >
            {t.close}
          </button>
        </div>
        {active ? (
          <ProjectMedia
            key={active.src}
            src={active.src}
            alt={active.alt}
            fallback={active.type}
            title={projectName}
            fit="center"
            className="min-h-20 flex-1"
          />
        ) : null}
        {canNavigate && activeIndex !== null ? (
          <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-2 text-sm">
            <button type="button" className="min-h-11 border border-line px-3 text-mute hover:text-ink" onClick={() => move(-1)}>
              {t.previousImage}
            </button>
            <span role="status" aria-atomic="true" className="text-faint tabular-nums">
              {activeIndex + 1} / {visible.length}
              <span className="sr-only">. {active?.alt}</span>
            </span>
            <button type="button" className="min-h-11 border border-line px-3 text-mute hover:text-ink" onClick={() => move(1)}>
              {t.nextImage}
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
