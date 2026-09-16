"use client"

import Image from "next/image"
import { useState } from "react"
import { PROFILE_MEDIA } from "@/config/assets"
import { useLocale } from "@/i18n/provider"

export function HeroPortrait() {
  const { t } = useLocale()
  const src = PROFILE_MEDIA.portrait
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(src) && !failed

  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-panel">
        {showPhoto && src ? (
          <Image
            src={src}
            alt={t.portraitAlt}
            fill
            sizes="(min-width: 1024px) 540px, 100vw"
            quality={92}
            unoptimized
            className="object-cover object-center"
            priority
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full flex-col justify-end px-5 py-4">
            <p className="text-xs text-accent-strong">{t.portraitForthcoming}</p>
            <p className="mt-1 text-sm text-mute">public/images/portrait.jpg</p>
          </div>
        )}
      </div>
    </div>
  )
}
