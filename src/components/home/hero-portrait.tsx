"use client"

import Image from "next/image"
import { useState } from "react"
import { PROFILE_MEDIA } from "@/config/assets"
import { useLocale } from "@/i18n/provider"

/**
 * Portrait is a plain next/image fill. We do not use `unoptimized`, so Vercel
 * serves a sized/optimized asset. On error we only clear the <img> — never swap
 * in "Portrait forthcoming" / filesystem-path placeholder copy.
 */
export function HeroPortrait() {
  const { t } = useLocale()
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-panel">
        {failed ? null : (
          <Image
            src={PROFILE_MEDIA.portrait}
            alt={t.portraitAlt}
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 640px) 384px, 100vw"
            quality={75}
            className="object-cover object-center"
            priority
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  )
}
