import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img, heroVideo, heroPoster } from "@/lib/assets";
import HeroLoop from "@/components/HeroLoop";
import SectionHeading from "@/components/sections/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import { SEOHead } from "@/components/seo/SEOHead";
import { organizationSchema } from "@/lib/seo/structured-data";
import { brandInfo, brandAddress } from "@/lib/brand";
import {
  FadeUp,
  StaggerChildren,
  TextReveal,
  NumberCounter,
  CardTiltLayer,
} from "@/components/motion";

export default function HomePage() {
  const { company, services, products, process, stats, testimonials, cta } = siteConfig;

  return (
    <>
      <SEOHead
        title={siteConfig.seo.title}
        description={siteConfig.seo.description}
        path="/"
        jsonLd={organizationSchema(brandInfo, brandAddress)}
      />
      <main>
        <HeroLoop videoSrc={heroVideo} poster={heroPoster} />

        {/* Value proposition — T7 */}
        <section className="section-pad bg-page">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="eyebrow">What we do</div>
              <TextReveal
                as="h2"
                className="mt-4 font-title text-[clamp(30px,4.4vw,54px)] leading-[1.06] tracking-[-0.02em] text-ink"
              >
                One press, one sheet at a time
              </TextReveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <FadeUp>
                <p className="text-[19px] leading-relaxed text-ink-soft">
                  {company.description} Everything leaves the studio on cotton paper thick
                  enough to hold a bite — deckled by hand, debossed under the platen, sealed
                  in sienna wax.
                </p>
              </FadeUp>
              <StaggerChildren className="mt-10 grid gap-6 sm:grid-cols-2" staggerDelay={0.1}>
                {[
                  {
                    t: "Ink mixed by hand",
                    d: "Bring a swatch, a wrapper, a photograph. We match it on the bench, not on a screen.",
                  },
                  {
                    t: "Paper you can feel",
                    d: "600gsm cotton, torn on all four edges, so the deboss sits deep and the corner softens with handling.",
                  },
                  {
                    t: "Short runs welcome",
                    d: "Twenty-five suites or two hundred. Art prints and studio goods have no minimum at all.",
                  },
                  {
                    t: "Shipped worldwide",
                    d: "Packed in rigid paper sleeves and sent from Lagos, usually five to nine days in transit.",
                  },
                ].map((item) => (
                  <div key={item.t} className="border-t border-border pt-5">
                    <h3 className="font-title text-xl text-ink">{item.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.d}</p>
                  </div>
                ))}
              </StaggerChildren>
            </div>
          </div>
        </section>

        {/* Services — CV8 sticker grid, T6 */}
        <section className="section-pad bg-shell paper-grain">
          <div className="shell">
            <SectionHeading
              eyebrow="Services"
              title="Four ways we can help"
              intro="From the first save the date to the last thank-you note, cut from the same paper."
            />
            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, i) => (
                <ServiceCard
                  key={service.slug}
                  index={i}
                  service={service}
                  imageSrc={img(`service-${service.slug}`, service.name)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Shop — products with real add-to-cart */}
        <section className="section-pad bg-page">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="The shop"
                title="Ready to order"
                intro="Signature suites and studio goods, pressed and stocked. Add to bag and we confirm your paper choice by email."
              />
              <Link
                href="/shop"
                className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-accent"
              >
                See the full shop <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {products.slice(0, 3).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Showcase mosaic — T5 */}
        <section className="section-pad bg-espresso">
          <div className="shell">
            <FadeUp className="max-w-2xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand">
                Selected work
              </div>
              <h2 className="mt-4 font-title text-[clamp(30px,4.4vw,54px)] font-light leading-[1.06] tracking-[-0.02em] text-page">
                Recent suites off the press
              </h2>
            </FadeUp>
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {siteConfig.work.map((item, i) => (
                <CardTiltLayer
                  key={item.slug}
                  intensity={0.22}
                  className={i === 0 ? "md:col-span-2" : ""}
                >
                  <figure className="group relative overflow-hidden rounded-md">
                    <img
                      src={img(item.slug, item.title)}
                      alt={item.title}
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                        i === 0 ? "aspect-[16/10]" : "aspect-[4/5] md:aspect-[4/5]"
                      }`}
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent p-6">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-sand">
                        {item.meta}
                      </div>
                      <div className="mt-1.5 font-title text-2xl text-page">{item.title}</div>
                      <p className="mt-1 text-sm text-page/70">{item.description}</p>
                    </figcaption>
                  </figure>
                </CardTiltLayer>
              ))}
            </div>
          </div>
        </section>

        {/* Type statement */}
        <section className="bg-sand">
          <div className="shell section-pad">
            <FadeUp className="mx-auto max-w-4xl text-center">
              <p className="font-title text-[clamp(26px,4vw,46px)] font-light leading-[1.18] tracking-[-0.02em] text-ink">
                “A wedding invitation is the first thing anyone touches of your marriage. It
                should feel like it cost someone their afternoon.”
              </p>
              <div className="mt-8 text-[11px] uppercase tracking-[0.24em] text-ink-soft">
                Ifeoma Adeyemi — Founder, at the press since {company.founded}
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Process — T15 */}
        <section className="section-pad bg-page">
          <div className="shell">
            <SectionHeading
              eyebrow="How it works"
              title="From your date to sealed envelopes"
              intro="Four steps, roughly four to six weeks for a full letterpress suite."
            />
            <ol className="mt-14 grid gap-10 md:grid-cols-4">
              {process.map((step, i) => (
                <FadeUp key={step.step} delay={i * 0.08}>
                  <li className="border-t-2 border-accent pt-6">
                    <div className="font-title text-4xl text-accent">{step.step}</div>
                    <h3 className="mt-4 font-title text-xl text-ink">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
                  </li>
                </FadeUp>
              ))}
            </ol>
          </div>
        </section>

        {/* Stats — T13 */}
        <section className="section-pad bg-shell">
          <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.08}>
                <div className="border-l border-border-strong pl-6">
                  <div className="font-title text-[clamp(38px,5vw,64px)] leading-none text-ink">
                    <NumberCounter to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-3 text-[11px] uppercase tracking-[0.22em] text-ink-soft">
                    {stat.label}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* Testimonials — T12 */}
        <section className="section-pad bg-page">
          <div className="shell">
            <SectionHeading eyebrow="Kind words" title="From couples and collectors" />
            <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-3" staggerDelay={0.1}>
              {testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="flex h-full flex-col justify-between rounded-md border border-border bg-surface p-7 deckle"
                >
                  <p className="font-title text-[19px] leading-relaxed text-ink">“{t.quote}”</p>
                  <footer className="mt-7 border-t border-border pt-5">
                    <div className="text-sm font-medium text-ink">{t.name}</div>
                    <div className="mt-0.5 text-[13px] text-ink-faint">{t.role}</div>
                  </footer>
                </blockquote>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-espresso">
          <img
            src={img("section-cta")}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="relative shell section-pad">
            <FadeUp className="max-w-2xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand">
                {cta.eyebrow}
              </div>
              <h2 className="mt-4 font-title text-[clamp(32px,5vw,64px)] font-light leading-[1.04] tracking-[-0.02em] text-page">
                {cta.title}
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-page/80">{cta.body}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={cta.primary.href}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
                >
                  {cta.primary.label} <ArrowUpRight size={16} />
                </Link>
                <Link
                  href={cta.secondary.href}
                  className="link-underline text-sm font-medium text-page/85"
                >
                  {cta.secondary.label}
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
    </>
  );
}
