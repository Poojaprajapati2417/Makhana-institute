import { useState } from "react"
import { Link } from "react-router-dom"
import { LOGO_SRC } from "../../constants/branding.js"

/**
 * @param {{ surface?: "light" | "dock" }} props
 * - `dock` — original raster only, sized for the light brand panel in the split navbar.
 * - `light` — logo + supplementary wordmark for light headers (e.g. future layouts).
 */
export function BrandMark({ surface = "light" }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const dock = surface === "dock"

  if (dock) {
    return (
      <Link
        to="/"
        className="flex min-w-0 items-center rounded-lg py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a227]"
        aria-label="Makhana Institute home"
      >
        {!logoFailed ? (
          <img
            src={LOGO_SRC}
            alt=""
            role="presentation"
            width={280}
            height={96}
            decoding="async"
            className="h-10 w-auto max-w-[min(72vw,220px)] object-contain object-left drop-shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:h-12 sm:max-w-[260px] lg:h-[3.35rem] lg:max-w-[300px]"
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <span className="flex items-center gap-2.5">
            <span
              className="grid h-11 w-11 shrink-0 place-content-center rounded-2xl bg-gradient-to-br from-makhana-green to-makhana-pink text-sm font-bold text-white shadow-md ring-1 ring-black/10"
              aria-hidden
            >
              MI
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-sm font-semibold text-makhana-green">Makhana</span>
              <span className="font-serif text-base font-semibold text-institute-black">Institute</span>
            </span>
          </span>
        )}
      </Link>
    )
  }

  /* light */
  const tagline = "text-institute-black/55"

  return (
    <Link
      to="/"
      className="group flex min-w-0 items-center gap-2 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-makhana-green sm:gap-3"
      aria-label="Makhana Institute home"
    >
      <span className="sr-only">Makhana Institute</span>
      {!logoFailed ? (
        <img
          src={LOGO_SRC}
          alt=""
          width={160}
          height={48}
          decoding="async"
          className="h-9 w-auto max-w-[120px] object-contain sm:h-10 sm:max-w-[160px]"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span
          className="grid h-10 w-10 shrink-0 place-content-center rounded-full bg-gradient-to-br from-makhana-green to-makhana-pink text-xs font-bold text-white shadow-inner ring-2 ring-black/10"
          aria-hidden
        >
          MI
        </span>
      )}
      <span className="flex min-w-0 flex-col leading-none">
        {logoFailed ? (
          <>
            <span className="font-serif text-lg font-semibold tracking-tight text-makhana-green sm:text-xl">Makhana</span>
            <span className="font-serif text-base font-semibold text-institute-black sm:text-lg">Institute</span>
          </>
        ) : (
          <span className="font-serif text-[11px] font-semibold uppercase tracking-[0.28em] text-institute-black sm:text-xs">
            Institute
          </span>
        )}
        <span className={`mt-1 hidden text-[10px] font-sans font-medium uppercase tracking-widest sm:inline ${tagline}`}>
          Field · Training · Quality
        </span>
      </span>
    </Link>
  )
}
