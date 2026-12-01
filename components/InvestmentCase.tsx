"use client";

import { useLanguage } from "@/lib/language-context";
import { whatsappHref } from "@/lib/config";
import { trackWhatsAppClick } from "@/lib/gtag";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { IconWhatsApp } from "./icons";

export default function InvestmentCase() {
  const { dict } = useLanguage();

  return (
    <section id="investir" className="bg-mist/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={dict.investmentCase.eyebrow}
          title={dict.investmentCase.title}
          subtitle={dict.investmentCase.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.investmentCase.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-ink/10 bg-paper p-6">
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={350}>
          <a
            href={whatsappHref(dict.investmentCase.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppClick}
            className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition-colors hover:bg-graphite sm:text-base"
          >
            <IconWhatsApp className="h-4 w-4" />
            {dict.investmentCase.ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
