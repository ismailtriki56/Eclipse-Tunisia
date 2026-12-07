"use client";

import { ButtonLink } from "@/components/ui/button";
import { Countdown } from "@/components/home/countdown";
import { site } from "@/lib/site";
import { totalityDestinations } from "@/lib/eclipse/destinations";
import { formatDuration } from "@/lib/format";
import { useLanguage } from "@/context/language-context";
import { destinationText } from "@/lib/destination-text";
import { EclipseHeroArt } from "@/components/home/eclipse-hero-art";

export function Hero() {
  const { t } = useLanguage();
  const longest = totalityDestinations()[0];
  const duration =
    formatDuration(longest?.centralDurationSeconds ?? null) ?? t.common.partial;
  const place = longest ? destinationText(t, longest.destination).name : "";
  const subheadline = t.hero.subheadline
    .replace("{place}", place)
    .replace("{duration}", duration);

  return (
    <section
      className="relative isolate flex min-h-[780px] items-end overflow-hidden"
      style={{ background: "linear-gradient(180deg,#27406B 0%,#6C6A83 38%,#D79B6B 66%,#F0C27E 74%)" }}
    >
      <div className="absolute inset-0">
        <EclipseHeroArt />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,28,50,.55) 0%, rgba(14,28,50,.3) 40%, rgba(14,28,50,0) 70%)",
          }}
        />
      </div>

      <div className="relative container-premium pt-[230px] pb-[120px]">
        <div className="max-w-[640px]">
          <p className="eyebrow-on-dark">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-6 h1-premium text-white">
            {t.hero.headline}
          </h1>

          <p className="mt-6 max-w-[520px] text-[18px] leading-[1.65] text-ivory/85">
            {subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-[14px]">
            <ButtonLink href="/packages" size="lg" variant="gold">
              {t.hero.viewPackages}
            </ButtonLink>
            <ButtonLink href="/explorer" size="lg" variant="ghost">
              {t.hero.explorePath}
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/50">
            {t.hero.countdown}
          </p>
          <Countdown
            target={site.greatestEclipseUtc}
            className="mt-3"
            labels={{
              days: t.hero.days,
              hours: t.hero.hours,
              minutes: t.hero.minutes,
              seconds: t.hero.seconds,
              complete: t.hero.complete,
            }}
          />
          <p className="mt-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ivory/40">
            {t.common.photoCredit}: Illustration · Wikimedia Commons
          </p>
        </div>
      </div>
    </section>
  );
}