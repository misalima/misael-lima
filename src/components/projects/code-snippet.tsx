"use client"

import { useState } from "react"
import { useLocale } from "@/i18n/provider"

export function CodeSnippet({
  code,
  filename,
  caption,
}: {
  code: string
  language?: string
  filename?: string
  caption?: string
}) {
  const { t } = useLocale()
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <figure className="overflow-hidden border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-line px-4">
        {filename ? <span className="font-mono text-xs text-faint">{filename}</span> : null}
        <button
          type="button"
          className="ml-auto min-h-11 px-1 text-sm text-mute hover:text-ink"
          onClick={copyCode}
          aria-label={t.copyCode}
        >
          {status === "copied" ? t.codeCopied : t.copyCode}
        </button>
      </div>
      <p role="status" className={status === "failed" ? "px-4 pt-3 text-sm text-mute" : "sr-only"}>
        {status === "copied" ? t.codeCopied : status === "failed" ? t.codeCopyFailed : ""}
      </p>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-ink/90">
        <code>{code}</code>
      </pre>
      {caption ? <figcaption className="border-t border-line px-4 py-3 text-sm text-mute">{caption}</figcaption> : null}
    </figure>
  )
}
