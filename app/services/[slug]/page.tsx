import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import { SEOHead } from "@/components/seo/SEOHead";
import { serviceSchema } from "@/lib/seo/structured-data";
import { brandInfo } from "@/lib/brand";
import { FadeUp } from "@/components/motion";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug);

  return (
    <>
      <SEOHead
        title={`${service.name} — ${siteConfig.company.name}`}
        description={service.description}
        path={`/services/${service.slug}`}
        jsonLd={serviceSchema({
          service,
          provider: brandInfo,
          areaServed: "Lagos, Nigeria",
          priceRange: service.price,
          serviceUrl: `${siteConfig.seo.siteUrl}/services/${service.slug}`,
        })}
      />
      <main>
        <PageHero
          eyebrow={`Services · ${service.duration}`}
          title={service.name}
          image={img(`service-${service.slug}`, service.name)}
          intro={service.description}
        />

        <section className="section-pad bg-page">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="What's included" title="Every commission covers" />
              <ul className="mt-10 space-y-5">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-4 border-t border-border pt-5">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    <span className="text-[16px] leading-relaxed text-ink">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 space-y-5 text-[16px] leading-relaxed text-ink-soft">
                <p>
                  We begin with paper. You will get physical samples of the stocks we think
                  suit the piece, along with ink drawdowns so you can see the colour on the
                  actual sheet rather than on a screen.
                </p>
                <p>
                  Once the layout is signed off, the run goes on the press. Turnaround for this
                  service is typically {service.duration.toLowerCase()} from approval, and we
                  will tell you honestly if your date does not leave enough room.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <FadeUp>
                <div className="rounded-md border border-border bg-surface p-7 deckle">
                  <div className="eyebrow">Pricing</div>
                  <div className="mt-3 font-title text-3xl text-ink">{service.price}</div>
                  <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-faint">Turnaround</dt>
                      <dd className="text-ink">{service.duration}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-faint">Minimum</dt>
                      <dd className="text-ink">25 pieces</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-faint">Studio</dt>
                      <dd className="text-right text-ink">{siteConfig.company.location}</dd>
                    </div>
                  </dl>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
                  >
                    Enquire about this
                  </Link>
                  <Link
                    href="/shop"
                    className="link-underline mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                  >
                    Or buy off the shelf <ArrowUpRight size={15} />
                  </Link>
                </div>
              </FadeUp>
            </aside>
          </div>
        </section>

        <section className="section-pad bg-shell paper-grain">
          <div className="shell">
            <SectionHeading eyebrow="Also from the studio" title="Other services" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group block rounded-md border border-border bg-surface p-7 transition hover:border-accent"
                >
                  <h3 className="font-title text-2xl text-ink">{other.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    {other.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    View <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
