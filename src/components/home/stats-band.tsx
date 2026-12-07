"use client";

import { eclipseFacts, totalityDestinations } from "@/lib/eclipse/destinations";
import { formatDuration } from "@/lib/format";
import { useLanguage } from "@/context/language-context";
import { destinationText } from "@/lib/destination-text";

export function StatsBand() {
  const { t, locale } = useLanguage();
  const longest = totalityDestinations()[0];
  const greatestClock = eclipseFacts.greatestEclipseLocal.split(" ")[0];
  const longestPlace = longest ? destinationText(t, longest.destination).name : "";
  const numberFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  const items = [
    {
      label: t.stats.longest,
      value: formatDuration(longest?.centralDurationSeconds ?? null),
      note: longestPlace,
    },
    {
      label: t.stats.greatest,
      value: greatestClock,
      note: t.stats.greatestLabel,
    },
    {
      label: t.stats.width,
      value: `${numberFormat.format(eclipseFacts.pathWidthKm)} km`,
      note: t.stats.widthLabel,
    },
    {
      label: t.stats.saros,
      value: `#${eclipseFacts.saros}`,
      note: t.stats.sarosLabel,
    },
  ];

  return (
    <section className="bg-navy text-ivory section-spacing">
      <div className="container-premium">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 text-center">
          {items.map((item) => (
            <div key={item.label}>
              <p className="stats-number">{item.value}</p>
              <p className="mt-[6px] text-[13px] leading-normal" style={{ color: "#EDE4D0" }}>
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}