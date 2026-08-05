import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { FadeUp, StaggerChildren } from "@/components/motion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Letterpress wedding invitations, save the dates, day-of stationery and custom art prints, pressed by hand in Lagos.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const { services, faq } = siteConfig;

  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Pressed, torn, sealed"
        image={img("section-services-hero")}
        intro="Everything below is made on our own presses in Yaba. Prices are per piece and scale down with quantity."
      />

      <section className="section-pad bg-page">
        <div className="shell">
          <SectionHeading
            eyebrow="What we make"
            title="Four services, one paper library"
            intro="Mix them freely — most couples start with save the dates and come back for the full suite."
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

      <section className="section-pad bg-shell paper-grain">
        <div className="shell space-y-16">
          {services.map((service, i) => (
            <FadeUp key={service.slug}>
              <div className="grid gap-10 border-t border-border-strong pt-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="eyebrow">0{i + 1}</div>
                  <h3 className="mt-3 font-title text-[clamp(26px,3.2vw,40px)] leading-tight text-ink">
                    {service.name}
                  </h3>
                  <div className="mt-4 text-sm text-ink-soft">
                    {service.price} · {service.duration}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                  >
                    Full details <ArrowUpRight size={15} />
                  </Link>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="text-[17px] leading-relaxed text-ink-soft">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] text-ink">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="section-pad bg-page">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="Before you commission" />
          </div>
          <StaggerChildren className="space-y-8 lg:col-span-7 lg:col-start-6" staggerDelay={0.08}>
            {faq.map((item) => (
              <div key={item.q} className="border-t border-border pt-6">
                <h3 className="font-title text-xl text-ink">{item.q}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <section className="section-pad bg-espresso">
        <div className="shell flex flex-wrap items-end justify-between gap-8">
          <FadeUp className="max-w-xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand">
              Ready to start
            </div>
            <h2 className="mt-4 font-title text-[clamp(30px,4.4vw,52px)] font-light leading-[1.06] text-page">
              Send us the date and we will send you paper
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
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-sand/50 px-7 py-3.5 text-sm font-medium text-page transition hover:bg-page/10"
            >
              Shop ready-to-order
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
