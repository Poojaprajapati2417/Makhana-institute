import * as Motion from "framer-motion"
import { Link } from "react-router-dom"
import { HiArrowRight } from "react-icons/hi2"
import { STUDIO_PROCESS_STEPS, STUDIO_VARIETIES } from "../../constants/cultivationStudio.js"
import { IMG } from "../../constants/placeholders.js"
import { ProcessStepper } from "../cultivation/ProcessStepper.jsx"
import { Button } from "../ui/Button.jsx"

const heroImage = IMG.labProcess
const ease = [0.22, 1, 0.36, 1]

const railVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
}

const railItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease } },
}

export function Hero() {
  const reduce = Motion.useReducedMotion()

  const imageMotion = reduce
    ? {}
    : {
        initial: { opacity: 0.88, scale: 1.03 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.78, ease },
      }

  const railMotion = reduce
    ? { initial: false }
    : {
        initial: "hidden",
        animate: "visible",
        variants: railVariants,
      }

  const item = reduce ? undefined : railItem

  return (
    <section className="relative overflow-x-clip border-b border-black/10 bg-institute-black" aria-labelledby="hero-heading">
      <div className="grid min-h-[min(92vh,880px)] grid-cols-1 lg:min-h-[min(88vh,900px)] lg:grid-cols-[3fr_2fr]">
        <Motion.motion.div className="relative min-h-[min(52vh,420px)] lg:min-h-0" {...imageMotion}>
          <img
            src={heroImage}
            alt="Makhana processing line with controlled environment and handling equipment"
            className="absolute inset-0 h-full w-full object-cover"
            width={1600}
            height={1067}
            loading="eager"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-black/40 lg:via-black/5 lg:to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-24 bg-gradient-to-l from-[#fffefb] from-15% via-[#fffefb]/88 via-45% to-transparent sm:w-32 md:w-40 lg:block lg:w-[clamp(5rem,14vw,11rem)]"
            aria-hidden
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:hidden" aria-hidden>
            <p className="max-w-md text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Makhana Institute</p>
          </div>
        </Motion.motion.div>

        <Motion.motion.div
          className="relative z-[2] flex flex-col justify-between border-t border-black/5 bg-gradient-to-b from-[#fffefb] via-paper to-[#e8f0ea] px-6 py-10 sm:px-8 sm:py-12 lg:-ml-10 lg:border-t-0 lg:bg-gradient-to-br lg:from-[#fffefb] lg:via-paper lg:to-[#e8f0ea] lg:pl-12 lg:pr-10 lg:pt-14 lg:shadow-[inset_1px_0_0_rgba(0,0,0,0.04)] xl:-ml-14 xl:pl-16"
          {...railMotion}
        >
          <div className="space-y-6">
            <Motion.motion.p className="text-xs font-semibold uppercase tracking-[0.28em] text-makhana-pink" variants={item}>
              Makhana Institute
            </Motion.motion.p>
            <Motion.motion.h1
              id="hero-heading"
              className="text-balance text-2xl font-bold uppercase leading-[1.12] tracking-tight text-institute-black sm:text-3xl lg:text-[2.1rem] xl:text-4xl"
              variants={item}
            >
              Elevating makhana: from ancient seed to sustainable future
            </Motion.motion.h1>
            <Motion.motion.p
              className="max-w-md text-pretty text-sm leading-relaxed text-institute-black/70 sm:text-base"
              variants={item}
            >
              Field schools, processing playbooks, and quality benchmarks — built with growers and aligned with export
              realities. One institute spine from pond edge to packaged pop.
            </Motion.motion.p>
            <Motion.motion.div className="flex flex-wrap gap-3" variants={item}>
              <Button as={Link} to="/services" variant="primary">
                View programs
              </Button>
              <Button
                as={Link}
                to="/contact"
                variant="ghost"
                className="border border-makhana-green/35 bg-white/60 text-makhana-green shadow-sm hover:bg-makhana-green/5"
              >
                Talk to our team
              </Button>
            </Motion.motion.div>
          </div>

          <div className="mt-10 space-y-8 lg:mt-12">
            <Motion.motion.div variants={item}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-makhana-green">Variety lens</p>
              <div className="mt-4 flex gap-4">
                {STUDIO_VARIETIES.map((v) => (
                  <div key={v.title} className="group flex flex-col items-center text-center">
                    <div className="relative h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
                      <div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-makhana-pink/35 to-makhana-green/40 opacity-90 transition group-hover:opacity-100"
                        aria-hidden
                      />
                      <div className="absolute inset-[3px] overflow-hidden rounded-full border-2 border-white shadow-md ring-1 ring-makhana-green/20">
                        <img src={v.image} alt="" className="h-full w-full object-cover" width={200} height={200} loading="lazy" />
                      </div>
                    </div>
                    <p className="mt-2 max-w-[5.5rem] text-[9px] font-bold uppercase leading-tight tracking-wide text-institute-black/80 line-clamp-2">
                      {v.title}
                    </p>
                  </div>
                ))}
              </div>
            </Motion.motion.div>

            <Motion.motion.div variants={item}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-makhana-pink">Process spine</p>
              <div className="mt-4 rounded-2xl border border-black/5 bg-white/50 px-3 py-5 backdrop-blur-sm">
                <ProcessStepper steps={STUDIO_PROCESS_STEPS} tone="light" />
              </div>
            </Motion.motion.div>

            <Motion.motion.div variants={item}>
              <Link
                to="/cultivation"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-makhana-pink underline-offset-4 transition hover:underline"
              >
                Open cultivation studio
                <HiArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </Motion.motion.div>
          </div>
        </Motion.motion.div>
      </div>
    </section>
  )
}
