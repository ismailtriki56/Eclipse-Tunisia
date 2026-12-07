"use client";

import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { getImage, imageCredit } from "@/data/images";
import { getDestination } from "@/data/destinations";
import type { TravelPackage } from "@/data/packages";
import { formatDuration, formatMoney } from "@/lib/format";
import { circumstancesFor, totalityDestinations } from "@/lib/eclipse/destinations";
import { availabilityFor } from "@/data/availability";
import { useLanguage } from "@/context/language-context";
import { localePath } from "@/lib/locale-path";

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
  const isLongest = longest?.destination.slug === pkg.destinationSlug;

  // Night count label
  const nightCount = pkg.nights === 0 ? t.common.dayExperience : 
    `${pkg.nights} ${pkg.nights === 1 ? t.common.night : t.common.nights}`;

  return (
    <article
      className={`
        card-premium relative overflow-hidden
        ${isLongest ? "border-2 border-[var(--color-gold)]" : ""}
        ${status === "sold_out" ? "opacity-90" : ""}
      `}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        {asset.url ? (
          <Image
            src={asset.url}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className={`
              h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]
              ${status === "sold_out" ? "sold-out-image" : ""}
            `}
          />
        ) : (
          <div className="h-full w-full" style={{
            background: "linear-gradient(135deg, #e4dac8 0%, #f7f1e5 50%, #e4dac8 100%)"
          }} />
        )}

        {/* Photo credit overlay */}
        {asset.url && (
          <span className="photo-credit-overlay">
            {imageCredit(asset)}
          </span>
        )}

        {/* Longest totality ribbon */}
        {isLongest && (
          <span className="longest-totality-ribbon">
            {t.packages.longestTotality}
          </span>
        )}

        {/* Limited badge */}
        {status === "limited" && (
          <span className="limited-badge">
            {t.availability.limited}
          </span>
        )}

        {/* Sold out badge */}
        {status === "sold_out" && (
          <span className="sold-out-badge">
            {t.availability.sold_out}
          </span>
        )}

        {/* Sold out overlay on image */}
        {status === "sold_out" && (
          <div className="sold-out-overlay" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-[26px]">
        {/* Label line: night count + place */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span className="text-navy font-bold">{nightCount}</span>
          <span className="text-[var(--color-dark-gold)] ml-2">{text?.tagline ?? pkg.kicker}</span>
        </p>

        {/* Title */}
        <h3 className="mt-2 card-title text-ink">
          <Link href={href} className="after:absolute after:inset-0">
            {text?.name ?? pkg.name}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-3 text-[14px] leading-[1.6] text-[var(--color-body-muted)] line-clamp-3">
          {(text?.summary ?? pkg.summary).replace(
            "{duration}",
            duration ?? t.common.partial,
          )}
        </p>

        {/* Price and button section */}
        <div className="mt-auto pt-[18px] border-t border-[var(--color-line)] flex items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: "#6B5A3A" }}>
              {t.common.fromPerPerson}
            </p>
            <p className="mt-1 price-display text-navy" style={{ color: status === "sold_out" ? "var(--color-muted-gray)" : "inherit" }}>
              {formatMoney(pkg.basePricePerPerson, pkg.currency)}
            </p>
          </div>
          <ButtonLink
            href={href}
            variant={status === "sold_out" ? "outline" : "navy"}
            size="sm"
            className="shrink-0"
          >
            {status === "sold_out" ? t.packages.joinWaitlist : t.common.viewItinerary}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}