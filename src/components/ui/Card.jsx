export function Card({ children, className = "", ...rest }) {
  return (
    <article
      className={`rounded-2xl border border-black/5 bg-white/80 p-6 shadow-[0_20px_60px_-24px_rgba(10,10,10,0.25)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-28px_rgba(10,10,10,0.35)] ${className}`.trim()}
      {...rest}
    >
      {children}
    </article>
  )
}
