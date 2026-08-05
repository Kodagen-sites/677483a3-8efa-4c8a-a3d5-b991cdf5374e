import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import { FadeUp, StaggerChildren, NumberCounter } from "@/components/motion";

export const metadata: Metadata = {
  title: "About the studio",
  description:
    "Marigold Paper Co is a letterpress studio in Yaba, Lagos, pressing wedding invitations and custom art prints on cotton paper since 2016.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { company, stats, process } = siteConfig;

  return (
    <main>
      <PageHero
        eyebrow="About the studio"
        title="A small press in Yaba"
        image={img("section-about-hero")}
        intro="Two platen presses, a wall of paper, and a rule that nothing leaves the room until it feels right in the hand."
      />

      <section className="section-pad bg-page">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our story"
              title="We started with one press and a wedding"
              intro="In 2016 we printed a friend's invitations on a borrowed Chandler & Price because the quotes she was getting all came back glossy and thin."
            />
            <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink-soft">
              <p>
                That first run taught us the thing we still build the studio around: the paper
                does most of the work. Thick cotton stock takes a deboss and holds it. It
                softens where fingers land. It smells faintly of nothing, which is somehow the
                right smell.
              </p>
              <p>
                Nine years later we press four to six suites a week — no more, because the
                press only moves as fast as someone can feed it. Between weddings we pull art
                print editions for galleries and collectors around Lagos.
              </p>
              <p>
                We are based on Herbert Macaulay Way in Yaba. You are welcome to come and put
                your hands on the paper before you commit to anything.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <FadeUp>
              <img
                src={img("section-story")}
                alt="Folding paper by hand in the Marigold Paper Co studio"
                className="w-full rounded-md object-cover deckle"
              />
              <figcaption className="mt-4 text-[13px] text-ink-faint">
                Folding vellum overlays, Yaba studio.
              </figcaption>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="section-pad bg-shell paper-grain">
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

      <section className="section-pad bg-page">
        <div className="shell">
          <SectionHeading
            eyebrow="How we work"
            title="Slow on purpose"
            intro="Each stage has a person's name attached to it. Nothing is batched out to a trade printer."
          />
          <StaggerChildren className="mt-14 grid gap-10 md:grid-cols-2" staggerDelay={0.1}>
            {process.map((step) => (
              <div key={step.step} className="border-t-2 border-accent pt-6">
                <div className="font-title text-4xl text-accent">{step.step}</div>
                <h3 className="mt-4 font-title text-2xl text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <section className="section-pad bg-espresso">
        <div className="shell flex flex-wrap items-end justify-between gap-8">
          <FadeUp className="max-w-xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand">
              Visit us
            </div>
            <h2 className="mt-4 font-title text-[clamp(28px,4vw,48px)] font-light leading-[1.08] text-page">
              {company.address}
            </h2>
            <p className="mt-5 text-[16px] text-page/75">{company.hours}</p>
          </FadeUp>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
          >
            Book a studio visit
          </Link>
        </div>
      </section>
    </main>
  );
}
