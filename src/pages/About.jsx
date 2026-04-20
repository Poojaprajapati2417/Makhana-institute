import { Link } from "react-router-dom"
import { IMG } from "../constants/placeholders.js"
import { Button } from "../components/ui/Button.jsx"

export default function About() {
  return (
    <article className="bg-gradient-to-b from-[#fcfaf5] via-white to-paper">
      <section className="relative overflow-hidden border-b border-black/10" aria-labelledby="about-heading">
        <img src={IMG.referenceKnowledge} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fffefb] via-[#fffefb]/95 to-[#fffefb]/75" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-makhana-pink">Institute profile</p>
          <h1 id="about-heading" className="mt-3 max-w-3xl text-4xl font-semibold text-institute-black">
            About Makhana Institute
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-institute-black/70">
            We combine field tradition with process discipline, turning scattered know-how into structured training for
            growers, processors, and product teams.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button as={Link} to="/cultivation" variant="primary">
              Read cultivation &amp; processing
            </Button>
            <Button as={Link} to="/services" variant="ghost">
              View institute programs
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          { title: "Field-first research", body: "Pond data, crop calendars, and grading logs shape every recommendation." },
          { title: "Practice-led training", body: "Every module ends with SOP drafts and checklists teams can use immediately." },
          { title: "Market alignment", body: "Quality ladders are mapped to export-grade expectations and buyer feedback." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-institute-black">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-institute-black/70">{item.body}</p>
          </div>
        ))}
      </section>
    </article>
  )
}
