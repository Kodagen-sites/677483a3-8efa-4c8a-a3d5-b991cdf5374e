"use client";

import { useState } from "react";
import { siteConfig } from "@/content/site-config";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    date: "",
    guests: "",
    service: siteConfig.services[0].slug,
    message: "",
  });

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const mailto = `mailto:${siteConfig.company.email}?subject=${encodeURIComponent(
    `Commission enquiry — ${values.name || "New enquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\nWedding date: ${values.date}\nGuest count: ${values.guests}\nService: ${values.service}\n\n${values.message}`
  )}`;

  if (sent) {
    return (
      <div className="rounded-md border border-accent bg-surface p-8">
        <h3 className="font-title text-2xl text-ink">Thank you — your email is ready to send</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          We have opened a pre-filled message in your mail app. Send it and we will reply within
          two working days with paper options and a quote. If nothing opened, write to us
          directly at{" "}
          <a href={`mailto:${siteConfig.company.email}`} className="link-underline text-accent">
            {siteConfig.company.email}
          </a>
          .
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-accent";
  const label = "block text-[11px] uppercase tracking-[0.2em] text-ink-soft";

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto;
        setSent(true);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={label} htmlFor="name">
            Your name
          </label>
          <input id="name" required value={values.name} onChange={set("name")} className={field} placeholder="Ada Nwosu" />
        </div>
        <div className="space-y-2">
          <label className={label} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={values.email}
            onChange={set("email")}
            className={field}
            placeholder="you@example.com"
          />
        </div>
        <div className="space-y-2">
          <label className={label} htmlFor="date">
            Wedding or delivery date
          </label>
          <input id="date" type="date" value={values.date} onChange={set("date")} className={field} />
        </div>
        <div className="space-y-2">
          <label className={label} htmlFor="guests">
            Approximate quantity
          </label>
          <input id="guests" value={values.guests} onChange={set("guests")} className={field} placeholder="120 suites" />
        </div>
      </div>

      <div className="space-y-2">
        <label className={label} htmlFor="service">
          What do you need
        </label>
        <select id="service" value={values.service} onChange={set("service")} className={field}>
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
          <option value="something-else">Something else entirely</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className={label} htmlFor="message">
          Tell us about it
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={set("message")}
          className={field}
          placeholder="Colours you love, a fabric, a photograph, anything at all."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-page transition hover:brightness-110"
      >
        Send enquiry
      </button>
    </form>
  );
}
