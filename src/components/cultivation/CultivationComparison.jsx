import { CULTIVATION_COMPARISON_ROWS } from "../../constants/cultivationComparison.js"
import { SectionTitle } from "../ui/SectionTitle.jsx"

export function CultivationComparison() {
  return (
    <section id="pond-vs-field" className="scroll-mt-28 space-y-8" aria-labelledby="comparison-heading">
      <SectionTitle
        id="comparison-heading"
        eyebrow="Systems compared"
        title="Makhana cultivation in pond ecosystem and agricultural fields"
        subtitle="Side-by-side view of operational realities — use it to brief teams, investors, or new growers choosing a system."
      />

      <div className="hidden overflow-hidden rounded-2xl border border-makhana-green/15 shadow-sm md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="border-b border-makhana-green/10 bg-mint px-4 py-3 text-left text-sm font-medium text-institute-black">
            Comparison of pond ecosystem vs field-based makhana cultivation (indicative field practices).
          </caption>
          <thead>
            <tr className="bg-makhana-green text-white">
              <th scope="col" className="px-4 py-3 font-semibold">
                Parameter
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Pond ecosystem
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Agricultural fields
              </th>
            </tr>
          </thead>
          <tbody>
            {CULTIVATION_COMPARISON_ROWS.map((row, i) => (
              <tr key={row.parameter} className={i % 2 === 0 ? "bg-mint/70" : "bg-white"}>
                <th scope="row" className="border-t border-makhana-green/10 px-4 py-3 font-semibold text-makhana-green-dark">
                  {row.parameter}
                </th>
                <td className="border-t border-makhana-green/10 px-4 py-3 text-institute-black/85">{row.pond}</td>
                <td className="border-t border-makhana-green/10 px-4 py-3 text-institute-black/85">{row.field}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {CULTIVATION_COMPARISON_ROWS.map((row) => (
          <article
            key={row.parameter}
            className="rounded-2xl border border-makhana-green/15 bg-gradient-to-br from-mint to-white p-4 shadow-sm"
          >
            <h3 className="text-base font-semibold text-makhana-green-dark">{row.parameter}</h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-makhana-pink">Pond ecosystem</dt>
                <dd className="mt-1 text-institute-black/85">{row.pond}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-makhana-green">Agricultural fields</dt>
                <dd className="mt-1 text-institute-black/85">{row.field}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <figure className="overflow-hidden rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
        <img
          src="/cultivation-comparison-reference.png"
          alt="Reference chart comparing pond and field makhana cultivation parameters"
          className="mx-auto max-h-[520px] w-full max-w-4xl object-contain"
          loading="lazy"
          width={1200}
          height={800}
        />
        <figcaption className="mt-3 text-center text-xs text-institute-black/55">
          Reference scan from institute materials — replace when final artwork is ready.
        </figcaption>
      </figure>
    </section>
  )
}
