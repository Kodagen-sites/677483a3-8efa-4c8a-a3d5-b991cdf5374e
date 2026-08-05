import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import { FadeUp, CardTiltLayer, StaggerChildren } from "@/components/motion";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected letterpress wedding suites, day-of stationery and art print editions pressed at Marigold Paper Co in Lagos.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const { work, testimonials } = siteConfig;

  return (
    <main>
      <PageHero
        eyebrow="Selected work"
        title="Things we have pressed"
        image={img("section-work-hero")}
        intro="A small sample. Most of what we make goes straight into an envelope, so consider this the part we managed to photograph."
      />

      <section className="section-pad bg-page">
        <div className="shell">
          <SectionHeading
            eyebrow="Portfolio"
            title="Suites, tables and editions"
            intro="Each piece below was mixed, pressed and finished in the Yaba studio."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {work.map((item, i) => (
              <CardTiltLayer
                key={item.slug}
                intensity={0.2}
                className={i % 3 === 0 ? "md:col-span-2" : ""}
              >
                <figure className="group overflow-hidden rounded-md border border-border bg-surface">
                  <img
                    src={img(item.slug, item.title)}
                    alt={item.title}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                      i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  />
                  <figcaption className="p-7">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-accent">
                      {item.meta}
                    </div>
                    <h3 className="mt-3 font-title text-2xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </figcaption>
                </figure>
              </CardTiltLayer>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-shell paper-grain">
        <div className="shell">
          <SectionHeading eyebrow="Kind words" title="What couples said afterwards" />
          <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-3" staggerDelay={0.1}>
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="flex h-full flex-col justify-between rounded-md border border-border bg-surface p-7"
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

      <section className="section-pad bg-espresso">
        <div className="shell flex flex-wrap items-end justify-between gap-8">
          <FadeUp className="max-w-xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand">
              Your turn
            </div>
            <h2 className="mt-4 font-title text-[clamp(30px,4.4vw,52px)] font-light leading-[1.06] text-page">
              Let's make something worth keeping
            </h2>
          </FadeUp>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
            >
              Start a commission
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-sand/50 px-7 py-3.5 text-sm font-medium text-page transition hover:bg-page/10"
            >
              See services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
