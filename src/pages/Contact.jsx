import { Link } from "react-router-dom"
import { IMG } from "../constants/placeholders.js"

export default function Contact() {
  return (
    <article className="bg-gradient-to-br from-[#fffefb] via-paper to-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="contact-heading">
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <header className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-makhana-pink">Connect with us</p>
            <h1 id="contact-heading" className="mt-3 text-4xl font-semibold text-institute-black">
              Contact
            </h1>
            <p className="mt-4 text-lg text-institute-black/70">
              A guided form, campus hours, and map embed will ship in the next iteration. Email{" "}
              <a className="font-semibold text-makhana-green underline-offset-4 hover:underline" href="mailto:hello@makhana.institute">
                hello@makhana.institute
              </a>{" "}
              for urgent inquiries. Technical questions on nursery spacing or roasting curves may reference our{" "}
              <Link className="font-semibold text-makhana-green underline-offset-4 hover:underline" to="/cultivation">
                cultivation guide
              </Link>{" "}
              first so we can respond with shared vocabulary.
            </p>
          </header>

          <figure className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg">
            <img src={IMG.referenceKnowledge} alt="Knowledge and process dashboard reference" className="h-full w-full object-cover" loading="lazy" />
          </figure>
        </div>
      </section>
    </article>
  )
}
