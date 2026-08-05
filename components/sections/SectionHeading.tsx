import type { ReactNode } from "react";
import { FadeUp } from "@/components/motion";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <FadeUp className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="mt-4 font-title text-[clamp(30px,4.4vw,54px)] leading-[1.06] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{intro}</p>
      ) : null}
      {children}
    </FadeUp>
  );
}
