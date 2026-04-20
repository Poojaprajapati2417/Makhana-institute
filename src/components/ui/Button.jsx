/**
 * @param {object} props
 * @param {React.ElementType} [props.as]
 * @param {'primary' | 'outline' | 'ghost' | 'soft'} [props.variant]
 */
export function Button({ as: Tag = "button", variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"

  const styles = {
    primary:
      "bg-makhana-green text-white shadow-sm hover:bg-makhana-green-dark focus-visible:outline-makhana-green",
    outline:
      "border border-white/70 text-white hover:bg-white/10 focus-visible:outline-white",
    ghost: "text-institute-black hover:bg-makhana-green/5 focus-visible:outline-makhana-green",
    soft:
      "bg-white text-makhana-pink shadow-sm ring-1 ring-black/5 hover:ring-makhana-pink/30 focus-visible:outline-makhana-pink",
  }

  return <Tag className={`${base} ${styles[variant]} ${className}`.trim()} {...props} />
}
