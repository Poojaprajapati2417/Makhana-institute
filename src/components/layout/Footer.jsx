import { Link } from "react-router-dom"
import { NEWS_TICKER_ITEMS } from "../../constants/newsTicker.js"
import { NAV_LINKS } from "../../constants/navigation.js"

const footerLink = "text-sm text-white/75 transition hover:text-white"

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-institute-black text-white">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-makhana-pink/30 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <p className="text-lg font-semibold">Makhana Institute</p>
          <p className="text-sm leading-relaxed text-white/70">
            Advancing makhana ecosystems through farmer training, transparent quality systems, and thoughtful market
            linkages.
          </p>
        </div>

        <nav aria-label="Footer explore">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Explore</p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link className={footerLink} to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Visit</p>
          <address className="mt-4 space-y-2 not-italic text-sm text-white/75">
            <p>Campus &amp; training yards</p>
            <p>Bihar heartland, India</p>
            <a className="block text-white underline-offset-4 hover:underline" href="mailto:hello@makhana.institute">
              hello@makhana.institute
            </a>
          </address>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Stay current</p>
          <p className="mt-4 text-sm text-white/70">Seasonal field notes — replace with newsletter form when ready.</p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/50 py-2">
        <p className="px-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-makhana-pink sm:px-6 lg:px-8">
          Recent institutional news
        </p>
        <div className="overflow-hidden">
          <div className="mi-marquee flex w-max gap-16 whitespace-nowrap px-4 py-1 text-xs text-white/70 sm:px-6 lg:px-8">
            {[...NEWS_TICKER_ITEMS, ...NEWS_TICKER_ITEMS].map((line, i) => (
              <span key={`${line}-${i}`} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-makhana-green" aria-hidden />
                {line}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Makhana Institute. All rights reserved.</p>
          <p className="text-white/45">Crafted for growers, processors, and curious eaters.</p>
        </div>
      </div>
    </footer>
  )
}
