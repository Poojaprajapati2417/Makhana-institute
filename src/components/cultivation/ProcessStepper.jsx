/**
 * Horizontal process rail — brand gradient line + nodes.
 * @param {{ steps?: string[], tone?: 'light' | 'dark', className?: string }} props
 */
export function ProcessStepper({ steps, tone = "light", className = "" }) {
  const line =
    tone === "dark"
      ? "bg-gradient-to-r from-makhana-green/40 via-makhana-pink/70 to-makhana-green/40"
      : "bg-gradient-to-r from-makhana-green/35 via-makhana-pink/60 to-makhana-green/35"
  const label = tone === "dark" ? "text-white/85" : "text-institute-black/80"
  const nodeRing = tone === "dark" ? "ring-white/30" : "ring-paper"

  return (
    <div className={className}>
      <div className="relative mx-auto max-w-4xl px-2">
        <div className={`pointer-events-none absolute left-4 right-4 top-[11px] h-[3px] rounded-full ${line}`} aria-hidden />
        <ol className="relative flex justify-between gap-1">
          {steps.map((labelText) => (
            <li key={labelText} className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
              <span
                className={`relative grid h-3.5 w-3.5 shrink-0 place-content-center rounded-full bg-gradient-to-br from-makhana-pink to-makhana-green shadow-[0_0_0_3px_rgba(255,255,255,0.35)] ring-2 ${nodeRing}`}
                aria-hidden
              />
              <span
                className={`max-w-[5.5rem] text-[9px] font-bold uppercase leading-snug tracking-wide sm:max-w-[7rem] sm:text-[10px] ${label}`}
              >
                {labelText}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
