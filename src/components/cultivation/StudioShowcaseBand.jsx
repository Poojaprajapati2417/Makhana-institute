import { Link } from "react-router-dom"
import { STUDIO_APPLICATIONS, STUDIO_PROCESS_STEPS } from "../../constants/cultivationStudio.js"
import { NEWS_TICKER_ITEMS } from "../../constants/newsTicker.js"
import { LOGO_SRC } from "../../constants/branding.js"
import { Button } from "../ui/Button.jsx"
import { ProcessStepper } from "./ProcessStepper.jsx"

function EfficiencyGauge() {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 shadow-inner">
      <p className="text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-makhana-pink">
        Processing efficiency
      </p>
      <p className="mt-1 text-center text-xs text-white/60">Illustrative dial — replace with live telemetry when wired.</p>
      <div className="relative mx-auto mt-6 h-36 w-56">
        <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="gaugeArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#006838" />
              <stop offset="55%" stopColor="#9e1f63" />
              <stop offset="100%" stopColor="#006838" />
            </linearGradient>
          </defs>
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeArc)"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        </svg>
        <div
          className="absolute bottom-2 left-1/2 h-[72px] w-1 origin-bottom rounded-full bg-gradient-to-t from-makhana-pink to-white shadow-[0_0_12px_rgba(158,31,99,0.8)]"
          style={{ transform: "translateX(-50%) rotate(-18deg)" }}
          aria-hidden
        />
        <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-2xl font-bold tabular-nums text-white">94%</p>
      </div>
      <div className="mt-6 border-t border-white/10 pt-6">
        <ProcessStepper steps={STUDIO_PROCESS_STEPS} tone="dark" />
      </div>
    </div>
  )
}

function NewsTicker({ items }) {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40 py-2">
      <p className="px-4 pb-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-makhana-pink">
        Recent institutional news
      </p>
      <div className="relative">
        <div className="mi-marquee flex w-max gap-16 whitespace-nowrap px-4 text-xs text-white/75">
          {doubled.map((line, i) => (
            <span key={`${line}-${i}`} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-makhana-green" aria-hidden />
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function StudioShowcaseBand() {
  return (
    <section className="border-b border-black/10 bg-paper py-16 sm:py-20" aria-labelledby="applications-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="applications-heading" className="font-serif text-3xl font-semibold text-institute-black sm:text-4xl">
          Featured product applications
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-institute-black/65">
          Premium pathways — each tile is a conversation starter for co-manufacturing or white-label pilots.
        </p>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-6 sm:grid-cols-3">
            {STUDIO_APPLICATIONS.map((app) => (
              <article
                key={app.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-x-6 top-4 h-2 rounded-full bg-gradient-to-r from-makhana-pink/60 to-makhana-green/60 blur-sm"
                    aria-hidden
                  />
                  <img
                    src={app.image}
                    alt={app.title}
                    className="relative h-full w-full object-cover"
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-institute-black">{app.title}</h3>
                  <Button as={Link} to={app.href} variant="ghost" className="mt-auto w-full justify-center text-xs font-bold uppercase">
                    Explore applications
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-institute-black via-[#06140f] to-makhana-green-dark p-6 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.65)] ring-1 ring-makhana-pink/20">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-makhana-pink">Live bench</p>
                <p className="mt-1 font-serif text-lg text-white">Makhana Institute</p>
              </div>
              <img src={LOGO_SRC} alt="" className="h-12 w-auto max-w-[100px] object-contain opacity-90" width={120} height={48} loading="lazy" />
            </div>
            <EfficiencyGauge />
            <NewsTicker items={NEWS_TICKER_ITEMS} />
          </div>
        </div>
      </div>
    </section>
  )
}
