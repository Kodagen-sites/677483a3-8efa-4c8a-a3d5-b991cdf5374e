import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { SocialLinks } from "@/components/social-icons";
import { FadeUp } from "@/components/motion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Commission letterpress wedding stationery or custom prints from Marigold Paper Co in Yaba, Lagos. We reply within two working days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { company, faq } = siteConfig;

  const details = [
    { Icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
    { Icon: Phone, label: "Phone", value: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}` },
    { Icon: MapPin, label: "Studio", value: company.address },
    { Icon: Clock, label: "Hours", value: company.hours },
  ];

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the paper"
        image={img("section-contact-hero")}
        intro="Send us your date, your quantity and anything you have already fallen for. We reply within two working days."
      />

      <section className="section-pad bg-page">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Enquiries"
              title="Start a commission"
              intro="No obligation and no deposit at this stage — this just gets the conversation started."
            />
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <FadeUp>
              <div className="rounded-md border border-border bg-surface p-7 deckle">
                <div className="eyebrow">Reach us directly</div>
                <ul className="mt-6 space-y-6">
                  {details.map(({ Icon, label, value, href }) => (
                    <li key={label} className="flex gap-4">
                      <Icon size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                          {label}
                        </div>
                        {href ? (
                          <a href={href} className="link-underline mt-1 block text-[15px] text-ink">
                            {value}
                          </a>
                        ) : (
                          <div className="mt-1 text-[15px] leading-relaxed text-ink">{value}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 border-t border-border pt-6">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                    Follow the press
                  </div>
                  <div className="mt-4">
                    <SocialLinks
                      socials={siteConfig.socials}
                      className="gap-5 text-accent"
                      iconClassName="h-5 w-5"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-shell paper-grain">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Good to know" title="Common questions" />
          </div>
          <div className="space-y-8 lg:col-span-7 lg:col-start-6">
            {faq.map((item, i) => (
              <FadeUp key={item.q} delay={i * 0.06}>
                <div className="border-t border-border-strong pt-6">
                  <h3 className="font-title text-xl text-ink">{item.q}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
