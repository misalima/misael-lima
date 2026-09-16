"use client"

import { useLocale } from "@/i18n/provider"

export function EngineeringDecision({
  title,
  context,
  decision,
  alternatives,
  tradeoffs,
}: {
  title: string
  context: string
  decision: string
  alternatives: string[]
  tradeoffs: string[]
}) {
  const { t } = useLocale()

  return (
    <article className="border-t border-line py-8">
      <h3 className="text-2xl text-ink">{title}</h3>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm text-faint">{t.decisionLabels.context}</h4>
          <p className="mt-2 text-sm leading-7 text-mute">{context}</p>
        </div>
        <div>
          <h4 className="text-sm text-faint">{t.decisionLabels.decision}</h4>
          <p className="mt-2 text-sm leading-7 text-ink/90">{decision}</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm text-faint">{t.decisionLabels.alternatives}</h4>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-mute">
            {alternatives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm text-faint">{t.decisionLabels.tradeoffs}</h4>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-mute">
            {tradeoffs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
