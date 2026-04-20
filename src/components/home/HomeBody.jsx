import * as Motion from "framer-motion"
import { Link } from "react-router-dom"
import { PILLARS, PRODUCT_PREVIEW, PROGRAMS, STATS } from "../../constants/homeContent.js"
import { IMG } from "../../constants/placeholders.js"
import { Reveal } from "../motion/Reveal.jsx"
import { Button } from "../ui/Button.jsx"
import { Card } from "../ui/Card.jsx"
import { SectionTitle } from "../ui/SectionTitle.jsx"

const ease = [0.22, 1, 0.36, 1]

export function HomeBody() {
  const reduce = Motion.useReducedMotion()

  return (
    <>
      <Reveal as="section" className="border-b border-black/5 bg-white" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Institute highlights
        </h2>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
          {STATS.map((item, i) => (
            <Motion.motion.div
              key={item.label}
              className="rounded-2xl bg-paper px-6 py-5 ring-1 ring-black/5"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={reduce ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.08, ease }}
            >
              <p className="text-3xl font-semibold text-makhana-green">{item.value}</p>
              <p className="mt-1 text-sm text-institute-black/65">{item.label}</p>
            </Motion.motion.div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="pillars-heading">
        <SectionTitle
          eyebrow="Why we exist"
          id="pillars-heading"
          title="A premium institute rooted in the pond, not the brochure."
          subtitle="We translate complex wetland dynamics into practical decisions farmers can deploy immediately — without drowning in jargon."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <Motion.motion.div
              key={pillar.title}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={reduce ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: reduce ? 0 : index * 0.09, ease }}
            >
              <Card aria-labelledby={`pillar-${index}`}>
                <p id={`pillar-${index}`} className="text-lg font-semibold text-institute-black">
                  {pillar.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-institute-black/70">{pillar.body}</p>
              </Card>
            </Motion.motion.div>
          ))}
        </div>
      </Reveal>

      <Reveal
        as="section"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        aria-labelledby="cultivation-teaser-heading"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-makhana-green/10 bg-gradient-to-br from-mint via-white to-makhana-pink/10 p-8 shadow-sm sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-makhana-pink/15 blur-3xl" aria-hidden />
          <div className="relative max-w-2xl space-y-4">
            <SectionTitle
              id="cultivation-teaser-heading"
              eyebrow="Field notebook"
              title="Pond versus field — then every step to a finished pop."
              subtitle="See the side-by-side comparison table, nursery timelines, harvest windows, grading sieves, roasting temperatures, and how pops are polished and packed."
            />
          </div>
          <div className="relative mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
            <Button as={Link} to="/cultivation" variant="primary" className="!px-7">
              Open cultivation guide
            </Button>
            <Button as={Link} to="/services" variant="ghost">
              Training services
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal
        as="section"
        className="bg-gradient-to-br from-makhana-green via-makhana-green-dark to-institute-black py-16 text-white"
        aria-labelledby="story-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Motion.motion.div
            className="relative"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            whileInView={reduce ? false : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-makhana-pink/40 to-transparent blur-2xl" aria-hidden />
            <figure className="relative overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-white/15">
              <img
                src={IMG.wetlandFarm}
                alt="Farmers working in lush green agricultural fields"
                className="h-full w-full object-cover"
                width={1600}
                height={1100}
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-5 text-sm text-white/85">
                Field immersions mirror real harvest pressure — not classroom hypotheticals.
              </figcaption>
            </figure>
          </Motion.motion.div>
          <Motion.motion.div
            className="space-y-6"
            initial={reduce ? false : { opacity: 0, x: 16 }}
            whileInView={reduce ? false : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.1, ease }}
          >
            <SectionTitle
              align="left"
              light
              id="story-heading"
              eyebrow="Our story"
              title="We steward a crop that only thrives when water, soil, and timing agree."
              subtitle="Makhana Institute convenes agronomists, cooperative leaders, and chefs to keep knowledge circulating — from pond edge to packaged snack."
            />
            <Button as={Link} to="/about" variant="soft" className="!text-makhana-green">
              Read our journey
            </Button>
          </Motion.motion.div>
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="programs-heading">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            id="programs-heading"
            eyebrow="Signature tracks"
            title="Programs engineered for busy farm calendars."
            subtitle="Modular intensives you can stack across seasons — each closes with checklists, SOP drafts, and mentor office hours."
          />
          <Button as={Link} to="/services" variant="ghost" className="self-start lg:self-auto">
            Browse services
          </Button>
        </div>
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {PROGRAMS.map((program, index) => (
            <Motion.motion.li
              key={program.name}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: reduce ? 0 : index * 0.1, ease }}
            >
              <Card className="h-full border-makhana-pink/10 bg-gradient-to-b from-white to-makhana-pink/5">
                <p className="text-xs font-semibold uppercase tracking-wide text-makhana-pink">Module {index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold text-institute-black">{program.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-institute-black/70">{program.blurb}</p>
              </Card>
            </Motion.motion.li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="border-y border-black/5 bg-white py-16" aria-labelledby="products-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            id="products-heading"
            eyebrow="Product studio"
            title="Transparent batches collaborators can taste and trace."
            subtitle="Pilot SKUs help us stress-test drying curves and packaging before scaling with partner brands."
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {PRODUCT_PREVIEW.map((item, i) => (
              <Motion.motion.article
                key={item.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={reduce ? false : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.56, delay: reduce ? 0 : i * 0.09, ease }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={IMG[item.imageKey]}
                    alt={`${item.name} — ${item.note}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    width={1200}
                    height={900}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="text-lg font-semibold text-institute-black">{item.name}</h3>
                  <p className="text-sm text-institute-black/70">{item.note}</p>
                </div>
              </Motion.motion.article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button as={Link} to="/products" variant="primary">
              Explore products
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal
        as="section"
        className="relative isolate overflow-hidden bg-institute-black py-16 text-white"
        aria-labelledby="cta-heading"
      >
        <img
          src={IMG.nature}
          alt="Misty mountain landscape representing sustainable agriculture"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          width={1600}
          height={1067}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-makhana-pink-dark via-institute-black/90 to-makhana-green/70" aria-hidden />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl space-y-3">
            <h2 id="cta-heading" className="text-3xl font-semibold sm:text-4xl">
              Ready to choreograph your next harvest?
            </h2>
            <p className="text-base text-white/80">
              Tell us about your pond cluster or processing line — we will co-design a sprint that respects your labor
              cycles.
            </p>
          </div>
          <Button as={Link} to="/contact" variant="soft" className="!px-8 !py-3 !text-base">
            Start a conversation
          </Button>
        </div>
      </Reveal>
    </>
  )
}
