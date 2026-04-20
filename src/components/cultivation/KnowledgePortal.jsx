import * as Motion from "framer-motion"
import { Link } from "react-router-dom"
import { HiMagnifyingGlass } from "react-icons/hi2"
import { STUDIO_JOURNALS } from "../../constants/cultivationStudio.js"
import { Button } from "../ui/Button.jsx"

const cardEase = [0.22, 1, 0.36, 1]

export function KnowledgePortal() {
  const reduce = Motion.useReducedMotion()

  return (
    <section className="border-b border-black/10 bg-gradient-to-b from-[#fbf6eb] to-[#f3ecdd] py-16 sm:py-20" aria-labelledby="portal-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-makhana-pink">Knowledge portal</p>
            <h2 id="portal-heading" className="mt-2 font-serif text-3xl font-semibold text-institute-black sm:text-4xl">
              Curated briefings
            </h2>
            <p className="mt-2 max-w-xl text-sm text-institute-black/65">
              Journal-style digests you can share with agronomists, plant managers, or investors — each routes into the
              technical appendix below.
            </p>
          </div>
          <div
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 shadow-sm sm:w-auto"
            role="search"
          >
            <HiMagnifyingGlass className="h-4 w-4 shrink-0 text-institute-black/40" aria-hidden />
            <input
              type="search"
              placeholder="Search topics (visual only for now)"
              className="min-w-0 flex-1 bg-transparent text-sm text-institute-black outline-none placeholder:text-institute-black/35"
              aria-label="Search knowledge portal placeholder"
              disabled
            />
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {STUDIO_JOURNALS.map((j, i) => (
            <Motion.motion.article
              key={j.title}
              className="relative flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-[#cdb98d] bg-gradient-to-b from-[#f8efdc] to-[#efe3c8] text-institute-black shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_72px_-34px_rgba(201,162,39,0.45)]"
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={reduce ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.56, delay: reduce ? 0 : i * 0.09, ease: cardEase }}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#d8bd82] via-[#c9a227] to-[#9b7a43]" aria-hidden />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-institute-black">{j.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-institute-black/70">{j.abstract}</p>
                <Button
                  as={Link}
                  to={j.href}
                  variant="soft"
                  className="mt-6 w-full justify-center !bg-white/75 !text-institute-black !ring-[#bfa06e]/40 hover:!bg-white"
                >
                  View abstract
                </Button>
              </div>
            </Motion.motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
