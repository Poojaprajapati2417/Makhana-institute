import { Link } from "react-router-dom"
import { Button } from "../components/ui/Button.jsx"
import { IMG } from "../constants/placeholders.js"

export default function Services() {
  return (
    <article className="bg-gradient-to-b from-white to-[#eef4ef]">
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr] lg:px-8" aria-labelledby="services-heading">
        <figure className="order-2 overflow-hidden rounded-3xl border border-black/10 shadow-lg lg:order-1">
          <img src={IMG.referenceVarieties} alt="Processing and varieties board reference" className="h-full w-full object-cover" loading="lazy" />
        </figure>
        <header className="order-1 space-y-4 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-makhana-pink">Programs</p>
          <h1 id="services-heading" className="text-4xl font-semibold text-institute-black">
            Services engineered for growers and processors
          </h1>
          <p className="text-lg text-institute-black/70">
            Each service bundle connects agronomy, operations, and commercial outcomes so teams can improve yields and
            consistency without breaking seasonal workflows.
          </p>
          <Button as={Link} to="/cultivation" variant="primary">
            Review technical modules
          </Button>
        </header>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "On-farm diagnostic and nursery planning",
            "Processing-line calibration and SOP drafting",
            "Buyer-readiness review with quality checkpoints",
          ].map((title) => (
            <div key={title} className="rounded-2xl border border-makhana-green/15 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-institute-black">{title}</h2>
              <p className="mt-2 text-sm text-institute-black/70">
                Practical templates, team coaching, and measurable targets tailored to your current stage.
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
