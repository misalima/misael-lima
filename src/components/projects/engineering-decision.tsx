"use client"

import { CodeSnippet } from "@/components/projects/code-snippet"
import { useLocale } from "@/i18n/provider"
import type { CodeSnippet as CodeSnippetData } from "@/content/types"

export function EngineeringDecision({
  title,
  context,
  decision,
  alternatives,
  tradeoffs,
  evidence,
}: {
  title: string
  context: string
  decision: string
  alternatives: string[]
  tradeoffs: string[]
  evidence?: CodeSnippetData
}) {
  const { t } = useLocale()

  return (
    <article className="border-t border-line py-8">
      <h3 className="text-2xl text-ink">{title}</h3>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.65] text-ink/90">{decision}</p>
      <p className="mt-4 max-w-[68ch] text-sm leading-7 text-mute">{context}</p>

      {evidence ? (
        <div className="mt-6">
          <CodeSnippet
            code={evidence.code}
            language={evidence.language}
            filename={evidence.filename}
            caption={evidence.caption}
          />
        </div>
      ) : null}

      {tradeoffs.length > 0 ? (
        <div className="mt-6 max-w-[68ch]">
          <h4 className="text-sm text-faint">{t.decisionLabels.tradeoffs}</h4>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-mute">
            {tradeoffs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {alternatives.length > 0 ? (
        <p className="mt-5 max-w-[68ch] text-sm leading-6 text-faint">
          <span className="text-mute">{t.alsoConsidered}: </span>
          {alternatives.join("; ")}
        </p>
      ) : null}
    </article>
  )
}
