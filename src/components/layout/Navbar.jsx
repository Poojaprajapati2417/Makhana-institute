import * as Motion from "framer-motion"
import { useState } from "react"
import { FaHandshake } from "react-icons/fa"
import { Link, NavLink } from "react-router-dom"
import { NAV_LINKS } from "../../constants/navigation.js"
import { BrandMark } from "./BrandMark.jsx"

const desktopLink =
  "relative z-10 inline-flex items-center justify-center px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5e6d3]/85 transition hover:text-[#fff6dd] xl:px-5 xl:text-[11px] xl:tracking-[0.22em]"

/** Dark green wood-grain band with subtle gold wash. */
function NavThemeBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden
      style={{
        background: `
          linear-gradient(180deg, rgba(255,245,220,0.08) 0%, transparent 38%, rgba(0,0,0,0.2) 100%),
          repeating-linear-gradient(92deg, rgba(0,0,0,0.04) 0px, transparent 1px, transparent 3px, rgba(0,0,0,0.03) 4px),
          linear-gradient(102deg, #041811 0%, #0a2f1f 24%, #0f3a28 48%, #0a2a1c 72%, #020b08 100%)
        `,
      }}
    />
  )
}

function NavOrnamentDivider({ className = "" }) {
  return (
    <span className={`pointer-events-none absolute -left-3 top-1/2 z-20 hidden h-7 w-7 -translate-y-1/2 items-center justify-center lg:inline-flex ${className}`} aria-hidden>
      <svg viewBox="0 0 28 28" className="h-7 w-7 drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]">
        <defs>
          <linearGradient id="dividerGold" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#f5dc95" />
            <stop offset="42%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8c6a27" />
          </linearGradient>
          <radialGradient id="dividerCore" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#fff6dd" />
            <stop offset="100%" stopColor="#d3ab54" />
          </radialGradient>
        </defs>
        <path d="M14 2c.9 2.1 2.5 3.9 4.8 5.3-2 .7-3.6 1.9-4.8 3.6-1.2-1.7-2.8-2.9-4.8-3.6C11.5 5.9 13.1 4.1 14 2Z" fill="url(#dividerGold)" />
        <path d="M14 26c-.9-2.1-2.5-3.9-4.8-5.3 2-.7 3.6-1.9 4.8-3.6 1.2 1.7 2.8 2.9 4.8 3.6-2.3 1.4-3.9 3.2-4.8 5.3Z" fill="url(#dividerGold)" />
        <path d="M2 14c2.1-.9 3.9-2.5 5.3-4.8.7 2 1.9 3.6 3.6 4.8-1.7 1.2-2.9 2.8-3.6 4.8-1.4-2.3-3.2-3.9-5.3-4.8Z" fill="url(#dividerGold)" />
        <path d="M26 14c-2.1.9-3.9 2.5-5.3 4.8-.7-2-1.9-3.6-3.6-4.8 1.7-1.2 2.9-2.8 3.6-4.8 1.4 2.3 3.2 3.9 5.3 4.8Z" fill="url(#dividerGold)" />
        <circle cx="14" cy="14" r="5.2" fill="url(#dividerCore)" stroke="#9b742b" strokeWidth="0.8" />
        <circle cx="14" cy="14" r="2.2" fill="#fff8e8" stroke="#b88f3a" strokeWidth="0.7" />
      </svg>
    </span>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const reduce = Motion.useReducedMotion()

  return (
    <Motion.motion.header
      className="sticky top-0 z-50"
      initial={reduce ? false : { opacity: 0.96, y: -6 }}
      animate={reduce ? false : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex min-h-[4.25rem] items-stretch overflow-hidden border-y-2 border-[#c9a227]/80 shadow-[0_14px_44px_-22px_rgba(0,0,0,0.5)]">
        <NavThemeBackdrop />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[min(92vw,300px)] bg-gradient-to-r from-black/35 via-black/10 to-transparent sm:w-[min(85vw,320px)] lg:w-[min(36rem,380px)]"
          aria-hidden
        />

        <div className="relative z-10 flex w-full min-w-0 items-stretch">
          <div className="flex shrink-0 items-center py-2 pl-4 pr-2 sm:pl-6 sm:pr-3 lg:pl-8 lg:pr-4">
            <BrandMark surface="dock" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex min-h-[4.25rem] flex-1 items-center gap-3 px-2 sm:px-4 lg:px-6">
              <nav className="mx-auto hidden min-w-0 flex-1 items-center justify-center lg:flex" aria-label="Primary">
                <div className="relative flex items-stretch overflow-visible rounded-xl border border-[#c9a227]/45 bg-black/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  {NAV_LINKS.map(({ to, label, display }, i) => (
                    <div key={to} className="relative">
                      {i > 0 ? <NavOrnamentDivider /> : null}
                      <NavLink
                        to={to}
                        end={to === "/"}
                        className={({ isActive }) =>
                          [
                            "relative inline-flex h-full items-center justify-center",
                            "bg-gradient-to-b from-black/20 via-black/35 to-black/55",
                            "px-4 py-3 xl:px-5",
                            "border-y border-y-[#d4af37]/20",
                            i === 0 ? "rounded-l-xl" : "",
                            i === NAV_LINKS.length - 1 ? "rounded-r-xl" : "",
                            i > 0 ? "border-l border-l-[#c9a227]/20" : "",
                            isActive
                              ? "shadow-[inset_0_0_0_1px_rgba(212,175,55,0.55)]"
                              : "hover:shadow-[inset_0_0_0_1px_rgba(212,175,55,0.28)]",
                          ].join(" ")
                        }
                      >
                        <span className={desktopLink}>{display ?? label}</span>
                      </NavLink>
                    </div>
                  ))}
                </div>
              </nav>

              <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
                <Link
                  to="/contact"
                  className="group relative hidden items-center gap-2 overflow-hidden rounded-lg border border-[#e8c766]/90 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2a0f12] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_-4px_rgba(0,0,0,0.45)] lg:inline-flex xl:px-5 xl:text-[11px] xl:tracking-[0.22em]"
                >
                  <span className="absolute inset-0 bg-gradient-to-b from-[#f0d78c] via-[#c9a227] to-[#8f6b2e] transition group-hover:brightness-105" />
                  <span className="relative z-10 flex items-center gap-2">
                    <FaHandshake className="h-4 w-4 shrink-0 text-[#2a0f12]" aria-hidden />
                    Get a consultation
                  </span>
                </Link>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#c9a227]/45 bg-[#062118]/85 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#f5e6d3] shadow-sm backdrop-blur-sm lg:hidden"
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                  onClick={() => setOpen((v) => !v)}
                >
                  {open ? "Close" : "Menu"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-[#c9a227]/30 bg-[#03110d] py-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.35em] text-[#d4af37]/90">
        Field intelligence · Processing calipers · Market linkage
      </div>

      <div
        id="mobile-nav"
        className={`border-b border-[#c9a227]/25 bg-gradient-to-b from-[#0a2a1c] to-[#041510] lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4" aria-label="Mobile primary">
          {NAV_LINKS.map(({ to, label, display }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wide ${
                  isActive ? "bg-[#c9a227]/15 text-[#fdf6e9]" : "text-[#f5e6d3]/75"
                }`
              }
              onClick={() => setOpen(false)}
            >
              {display ?? label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-[#e8c766]/90 bg-gradient-to-b from-[#f0d78c] via-[#c9a227] to-[#8f6b2e] px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-[#2a0f12] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
            onClick={() => setOpen(false)}
          >
            <FaHandshake className="h-5 w-5 shrink-0 text-[#2a0f12]" aria-hidden />
            Get a consultation
          </Link>
        </nav>
      </div>
    </Motion.motion.header>
  )
}
