import { Link } from "react-router-dom"
import { STUDIO_JOURNALS, STUDIO_VARIETIES } from "../../constants/cultivationStudio.js"
import { IMG } from "../../constants/placeholders.js"

export function CultivationStudioHero() {
  return (
    <section
      className="relative overflow-hidden border-b border-black/10 bg-[#f7f2e6] pb-12 pt-8 sm:pb-16 sm:pt-10"
      aria-labelledby="studio-hero-heading"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#c8b892] shadow-[0_28px_80px_-30px_rgba(0,0,0,0.5)]">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-[420px] bg-institute-black lg:min-h-[760px]">
              <img
                src={IMG.labProcess}
                alt="Processing facility with makhana workflow in progress"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-5 py-6 sm:px-6">
                <p className="text-xl font-semibold text-white">Makhana varieties</p>
                <div className="mt-4 flex gap-3">
                  {STUDIO_VARIETIES.map((v) => (
                    <div key={v.title} className="h-14 w-14 overflow-hidden rounded-lg border border-white/35 sm:h-16 sm:w-16">
                      <img src={v.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#f8f3e8] p-6 sm:p-8 lg:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-makhana-pink">Cultivation studio</p>
              <h1
                id="studio-hero-heading"
                className="mt-4 text-balance text-3xl font-semibold uppercase leading-[1.08] tracking-tight text-institute-black sm:text-5xl"
              >
                Advancing the makhana industry, sustainably.
              </h1>

              <div className="mt-8">
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-institute-black">Makhana varieties</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {STUDIO_VARIETIES.map((v) => (
                    <figure key={v.title} className="text-center">
                      <div className="mx-auto relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#d9c7a2] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] ring-1 ring-[#b79b6b] sm:h-28 sm:w-28">
                        <img src={v.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <figcaption className="mt-3 rounded-xl border border-[#d7c7a6] bg-white/75 px-2 py-1.5 text-xs font-semibold leading-tight text-institute-black">
                        {v.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="mt-9">
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-institute-black">Research papers</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {STUDIO_JOURNALS.map((j) => (
                    <article
                      key={j.title}
                      className="flex min-h-[210px] flex-col rounded-2xl border border-[#ccb88f] bg-gradient-to-b from-[#f8efdc] to-[#efe2c6] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                    >
                      <h3 className="font-serif text-lg font-semibold leading-tight text-institute-black">{j.title}</h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-institute-black/75">{j.abstract}</p>
                      <Link
                        to={j.href}
                        className="mt-3 inline-flex w-fit rounded-full border border-[#be9f64] bg-white/75 px-3 py-1 text-xs font-semibold text-institute-black transition hover:bg-white"
                      >
                        View brief
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
