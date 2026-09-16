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
  return (
    <figure className="overflow-hidden border border-line bg-panel">
      {filename ? (
        <figcaption className="border-b border-line px-4 py-2 font-mono text-[11px] text-faint">
          {filename}
        </figcaption>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-ink/90">
        <code>{code}</code>
      </pre>
      {caption ? <p className="border-t border-line px-4 py-3 text-sm text-mute">{caption}</p> : null}
    </figure>
  )
}
