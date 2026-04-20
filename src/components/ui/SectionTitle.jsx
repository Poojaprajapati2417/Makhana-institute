const alignMap = {
  left: "text-left items-start",
  center: "text-center items-center mx-auto",
}

/**
 * @param {object} props
 * @param {string} [props.eyebrow]
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {'left' | 'center'} [props.align]
 * @param {boolean} [props.light] — light text on dark bands
 * @param {string} [props.id] — for aria-labelledby on parent sections
 */
export function SectionTitle({ eyebrow, title, subtitle, align = "left", light = false, id }) {
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignMap[align]}`}>
      {eyebrow ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-white/70" : "text-makhana-pink"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className={`text-balance text-3xl font-semibold sm:text-4xl ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {subtitle ? (
        <p className={`text-pretty text-base leading-relaxed sm:text-lg ${light ? "text-white/80" : "text-institute-black/70"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
