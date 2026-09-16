"use client"

import Image from "next/image"
import { useState } from "react"
import { MediaPlaceholder } from "@/components/projects/media-placeholder"
import { useLocale } from "@/i18n/provider"
import { cn } from "@/lib/utils"
import type { PlaceholderType } from "@/content/types"

export function ProjectMedia({
  src,
  alt,
  fallback,
  title,
  className,
  priority = false,
}: {
  src?: string | null
  alt: string
  fallback: PlaceholderType
  title: string
  className?: string
  priority?: boolean
}) {
  const { t } = useLocale()
  const [failed, setFailed] = useState(false)
  const showPlaceholder = !src || failed

  return (
    <div className={cn("relative w-full min-w-0 overflow-hidden", className)}>
      {showPlaceholder ? (
        <MediaPlaceholder
          title={title}
          label={t.screenshotForthcoming}
          variant={fallback}
          className="absolute inset-0"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          className="object-contain object-left-top bg-panel"
          priority={priority}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
