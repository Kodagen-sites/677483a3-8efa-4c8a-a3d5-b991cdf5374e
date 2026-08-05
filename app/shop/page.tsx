import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { FadeUp } from "@/components/motion";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Ready-to-order letterpress invitation suites, save the dates, art prints and studio goods from Marigold Paper Co, Lagos.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const { products } = siteConfig;
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <main>
      <PageHero
        eyebrow="The shop"
        title="Ready to order"
        image={img("section-shop-hero")}
        intro="Signature suites and studio goods, pressed and stocked. Add to bag and we confirm your paper and quantity by email."
      />

      <section className="section-pad bg-page">
        <div className="shell">
          <SectionHeading
            eyebrow="Everything in stock"
            title="Paper goods, off the shelf"
            intro="Prices are in naira and include VAT. Shipping is calculated at checkout."
          />
          <FadeUp className="mt-8 flex flex-wrap gap-3">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border bg-surface px-4 py-1.5 text-[12px] uppercase tracking-[0.16em] text-ink-soft"
              >
                {c}
              </span>
            ))}
          </FadeUp>
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-shell paper-grain">
        <div className="shell grid gap-10 md:grid-cols-3">
          {[
            {
              t: "Shipped from Lagos",
              d: "Packed flat in rigid paper sleeves. Five to nine days worldwide, two to three days within Nigeria.",
            },
            {
              t: "Paper confirmed by email",
              d: "After you order we send a photograph of your exact stock before anything goes on the press.",
            },
            {
              t: "Returns on stock goods",
              d: "Unopened studio goods can come back within fourteen days. Personalised suites cannot.",
            },
          ].map((item, i) => (
            <FadeUp key={item.t} delay={i * 0.08}>
              <div className="border-t-2 border-accent pt-6">
                <h3 className="font-title text-xl text-ink">{item.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.d}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </main>
  );
}
