"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MagneticButton, ScrollHint } from "@/components/motion";
import { siteConfig } from "@/content/site-config";

/**
 * Archetype G — Mixed-Media Hybrid, render mode "loop".
 * Ambient Veo clip plays behind; text is anchored lower-left because the
 * generated composition keeps its subject in the right third.
 */
export default function HeroLoop({
  videoSrc,
  poster,
}: {
  videoSrc?: string;
  poster?: string;
}) {
  const { hero } = siteConfig;

  return (
    <section className="relative min-h-[92svh] w-full overflow-hidden bg-espresso">
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : poster ? (
        <img src={poster} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-tr from-espresso via-espresso/70 to-espresso/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso to-transparent" />

      <div className="relative flex min-h-[92svh] items-end">
        <div className="shell w-full pb-20 pt-40 md:pb-28">
          <div className="max-w-[46ch]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-sand"
            >
              <span className="mr-3 inline-block h-px w-10 align-middle bg-sand/60" />
              {hero.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-title text-[clamp(46px,8vw,104px)] font-light leading-[0.98] tracking-[-0.03em] text-page"
            >
              {hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-[52ch] text-[17px] leading-relaxed text-page/80"
            >
              {hero.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href={hero.ctaPrimary.href}
                strength={0.18}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
              >
                {hero.ctaPrimary.label}
              </MagneticButton>
              <Link
                href={hero.ctaSecondary.href}
                className="link-underline text-sm font-medium tracking-wide text-page/85"
              >
                {hero.ctaSecondary.label}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <ScrollHint label="Scroll" accentColor="#E5C9A8" />
      </div>
    </section>
  );
}
