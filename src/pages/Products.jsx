import { Link } from "react-router-dom"
import { Button } from "../components/ui/Button.jsx"
import { IMG } from "../constants/placeholders.js"

export default function Products() {
  return (
    <article className="bg-[#f5efdf]">
      <section className="border-b border-black/10" aria-labelledby="products-heading">
        <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:px-8 lg:py-8">
          <figure className="relative overflow-hidden rounded-[1.8rem] border border-[#b5935a]/50 bg-[#efe3ca] shadow-[0_18px_50px_-30px_rgba(45,23,8,0.55)]">
            <img
              src="/images/products-banner-hero.png"
              alt="Makhana snack pouch, energy bars, and protein powder arranged on a wooden table"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute right-[0%] top-[0%] hidden lg:block">
              <h1
                id="products-heading"
                className="max-w-[16ch] bg-gradient-to-l from-[#f7f1e4]/100 via-[#f7f1e4]/94 to-transparent px-4 py-2 text-right text-[2rem] font-semibold uppercase leading-relaxed tracking-tight text-institute-black"
              >
                Featured applications: finished makhana products
              </h1>
            </div>
          </figure>
          <div className="rounded-b-2xl border-x border-b border-[#c7ad83]/60 bg-[#f1e4c9] px-5 py-4 lg:hidden">
            <h1 id="products-heading-mobile" className="mt-2 text-2xl font-semibold uppercase leading-tight text-institute-black">
              Featured applications: finished makhana products
            </h1>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f8f2e5] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold uppercase tracking-tight text-institute-black sm:text-3xl">
              Featured product applications
            </h2>
            <Button as={Link} to="/contact" variant="ghost" className="hidden border border-black/10 bg-white/70 sm:inline-flex">
              Explorations
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { name: "Gourmet spice-dusted snack", image: IMG.productPouch },
              { name: "Energy bar with makhana", image: IMG.grains },
              { name: "Protein-supplement powder", image: IMG.labProcess },
            ].map((item) => (
              <article key={item.name} className="overflow-hidden rounded-2xl border border-[#c8b08a]/70 bg-[#fff8ea] shadow-sm">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="px-3 py-3">
                  <p className="text-sm font-medium text-institute-black">{item.name}</p>
                  <Button as={Link} to="/contact" variant="ghost" className="mt-2 border border-black/10 bg-white !px-3 !py-1.5 text-xs">
                    Explore applications
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
