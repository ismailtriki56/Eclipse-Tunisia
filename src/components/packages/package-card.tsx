"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getImage, imageCredit } from "@/data/images";
import { getDestination } from "@/data/destinations";
import type { TravelPackage } from "@/data/packages";
import { formatDuration, formatMoney } from "@/lib/format";
import { circumstancesFor } from "@/lib/eclipse/destinations";
import { availabilityFor } from "@/data/availability";
import { useLanguage } from "@/context/language-context";
import { localePath } from "@/lib/locale-path";
import { totalityDestinations } from "@/lib/eclipse/destinations";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const asset = getImage(pkg.imageKey);
  const destination = getDestination(pkg.destinationSlug);
  const duration = destination
    ? formatDuration(circumstancesFor(destination).centralDurationSeconds)
    : null;
  const { t, locale } = useLanguage();
  const text = (
    t.packageText as Record<string, { name: string; tagline: string; summary: string }>
  )[pkg.slug];
  const status = availabilityFor(pkg.slug);
  const href = localePath(locale, `/packages/${pkg.slug}`);

  // Check if this package has the longest totality
  const longest = totalityDestinations()[0];
  const isLongestTotality = longest?.destination.slug === pkg.destinationSlug;

  return (
    <article className="group relative z-0 flex flex-col overflow-hidden card-premium">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={asset.url}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        {/* Photo credit overlay */}
        <div className="absolute bottom-2 left-2 right-2 text-right">
          <p className="text-[10px] text-white/80 text-right pr-2">
            {imageCredit(asset)}
          </p>
        </div>

        {/* Badges top-left */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge tone="total">
            {pkg.nights === 0
              ? t.packages.dayExperience
              : `${pkg.nights} ${pkg.nights === 1 ? t.common.night : t.common.nights}`}
          </Badge>
        </div>

        {/* Availability badges top-right */}
        <div className="absolute right-3 top-3 flex flex-col gap-1">
          {status === "limited" && (
            <Badge tone="limited">{t.availability.limited}</Badge>
          )}
          {status === "sold_out" && (
            <>
              <Badge tone="soldOut">{t.availability.sold_out}</Badge>
              <Badge tone="waitlist" className="mt-1">
                {t.common.waitlist}
              </Badge>
            </>
          )}
        </div>

        {/* Longest totality ribbon */}
        {isLongestTotality && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 rounded-r-[2px] border-l-2 border-gold bg-gold/10 px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-gold-600">
              {t.packages.longestTotality}
            </span>
          </div>
        )}

        {/* Sold out overlay */}
        {status === "sold_out" && (
          <div className="absolute inset-0 bg-navy/25 backdrop-blur-sm" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-600">
          {text?.tagline ?? pkg.kicker}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
          <Link href={href} className="after:absolute after:inset-0">
            {text?.name ?? pkg.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {(text?.summary ?? pkg.summary).replace(
            "{duration}",
            duration ?? t.common.partial,
          )}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
              {t.common.totalityAtBase}
            </dt>
            <dd className="mt-0.5 font-mono text-sm text-ink">
              {duration ?? t.common.partial}
            </dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
              {t.common.from}
            </dt>
            <dd className="mt-0.5 font-display text-xl font-semibold text-ink">
              {formatMoney(pkg.basePricePerPerson, pkg.currency)}
              <span className="ml-1 font-sans text-[0.65rem] font-medium uppercase tracking-wider text-muted">
                {t.common.perPerson}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-[0.7rem] text-muted">
            {t.common.photoCredit}: {imageCredit(asset)}
          </p>
          <ButtonLink
            href={href}
            variant={status === "sold_out" ? "outline" : "secondary"}
            size="sm"
            className="relative z-10 shrink-0"
          >
            {status === "sold_out" ? t.common.waitlist : t.common.viewOutline}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
