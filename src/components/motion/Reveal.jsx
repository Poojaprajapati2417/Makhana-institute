import * as Motion from "framer-motion"

const ease = [0.22, 1, 0.36, 1]

/**
 * Scroll-in fade + slight lift. Renders a plain element when reduced motion is preferred.
 */
export function Reveal({ children, className = "", delay = 0, amount = 0.15, as: Tag = "div", ...rest }) {
  const reduce = Motion.useReducedMotion()

  if (reduce) {
    return Tag === "section" ? (
      <section className={className} {...rest}>
        {children}
      </section>
    ) : (
      <div className={className} {...rest}>
        {children}
      </div>
    )
  }

  const M = Tag === "section" ? Motion.motion.section : Motion.motion.div

  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.56, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  )
}
