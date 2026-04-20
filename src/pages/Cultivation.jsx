import { CultivationComparison } from "../components/cultivation/CultivationComparison.jsx"
import { CultivationStudioHero } from "../components/cultivation/CultivationStudioHero.jsx"
import { KnowledgePortal } from "../components/cultivation/KnowledgePortal.jsx"
import { ProcessGuide } from "../components/cultivation/ProcessGuide.jsx"
import { StudioShowcaseBand } from "../components/cultivation/StudioShowcaseBand.jsx"
import { SectionTitle } from "../components/ui/SectionTitle.jsx"
import { CULTIVATION_CHAPTERS } from "../constants/cultivationProcess.js"

const toc = [
  { href: "#pond-vs-field", label: "Pond vs field comparison" },
  ...CULTIVATION_CHAPTERS.map((c) => ({ href: `#${c.id}`, label: c.title })),
]

export default function Cultivation() {
  return (
    <article>
      <CultivationStudioHero />
      <KnowledgePortal />
      <StudioShowcaseBand />

      <section className="border-t border-black/10 bg-gradient-to-b from-[#fffdf8] to-[#f5efe1] py-16 sm:py-20" aria-labelledby="reference-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            id="reference-heading"
            eyebrow="Technical appendix"
            title="Protocols, comparisons, and field copy you can cite."
            subtitle="The studio above is the narrative layer; this section holds tables and long-form steps for agronomists and plant leads."
          />

          <nav
            className="mt-8 rounded-2xl border border-[#cbb98e] bg-gradient-to-br from-[#f8f0de] to-[#fffdf8] p-5 shadow-sm"
            aria-label="On this page"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-makhana-pink">On this page</p>
            <ul className="mt-3 columns-1 gap-x-10 text-sm text-institute-black/85 sm:columns-2">
              {toc.map((item) => (
                <li key={item.href} className="break-inside-avoid py-1">
                  <a className="font-medium underline-offset-4 hover:underline" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-14 space-y-16">
            <CultivationComparison />
            <section aria-labelledby="process-guide-heading">
              <h2 id="process-guide-heading" className="text-3xl font-semibold text-institute-black">
                Process of makhana cultivation
              </h2>
              <p className="mt-3 max-w-3xl text-base text-institute-black/70">
                The sequence below mirrors how growers and processors describe the work — from water budgeting to the
                final pack.
              </p>
              <div className="mt-10">
                <ProcessGuide chapters={CULTIVATION_CHAPTERS} />
              </div>
            </section>
          </div>
        </div>
      </section>
    </article>
  )
}
