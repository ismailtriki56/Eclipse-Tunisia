import type { Metadata } from "next";
import { PageHeader } from "@/components/page-shell";
import { Container, SectionHeading } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PackageCard } from "@/components/packages/package-card";
import { packages } from "@/data/packages";
import { getDestination } from "@/data/destinations";
import { circumstancesFor } from "@/lib/eclipse/destinations";
import { formatDuration, formatMoney } from "@/lib/format";
import { getDictionary, isLocale, locales } from "@/i18n";
import { site } from "@/lib/site";
import { images } from "@/data/images";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const t = getDictionary(locale);
  const hero = images.eclipseHero;
  const languages = Object.fromEntries(
    locales.map((item) => [item, `${site.siteUrl}/${item}/packages`]),
  ) as Record<string, string>;

  return {
    metadataBase: new URL(site.siteUrl),
    title: t.packages.title,
    description: t.packages.description,
    alternates: {
      canonical: `/${locale}/packages`,
      languages,
    },
    openGraph: {
      title: t.packages.title,
      description: t.packages.description,
      type: "website",
      locale:
        locale === "fr" ? "fr_FR" : locale === "ar" ? "ar_TN" : "en_GB",
      url: `/${locale}/packages`,
      siteName: site.name,
      images: [
        {
          url: hero.url,
          width: 1200,
          height: 630,
          alt: hero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.packages.title,
      description: t.packages.description,
      images: [hero.url],
    },
  };
}

export default async function PackagesPage({ params }: Props) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en");
  const text = t.packageText as Record<string, { name: string }>;
  const detail = t.packageDetail as Record<
    string,
    { area: string; bestFor: string[] }
  >;

  const notes = [
    { title: t.packages.whatPriceIs, body: t.packages.whatPriceIsBody },
    { title: t.packages.whatPriceIsNot, body: t.packages.whatPriceIsNotBody },
    { title: t.packages.howToUse, body: t.packages.howToUseBody },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t.packages.headerEyebrow}
        title={t.packages.headerTitle}
        description={t.packages.headerDesc}
      />

      <Container className="py-14 sm:py-20">
        <div className="rounded-2xl border border-gold-600/30 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-ink">
          {t.packages.illustrativeBanner}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow={t.packages.headerEyebrow}
            title={t.packages.sideBySide}
            description={t.packages.sideBySideDesc}
          />

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
            <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ivory">
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.packages.headerEyebrow}
                  </th>
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.packages.variant}
                  </th>
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.common.nights}
                  </th>
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.common.totalityAtBase}
                  </th>
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.common.from}
                  </th>
                  <th className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {t.packages.bestFor}
                  </th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => {
                  const destination = getDestination(pkg.destinationSlug);
                  const circumstances = destination
                    ? circumstancesFor(destination)
                    : null;
                  return (
                    <tr key={pkg.slug} className="border-b border-line/70 last:border-0">
                      <td className="px-5 py-4">
                        <p className="font-display text-base font-semibold text-ink">
                          {text[pkg.slug]?.name ?? pkg.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {detail[pkg.slug]?.area ?? pkg.area}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-muted">
                        {destination?.name ?? pkg.eclipseBase}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-ink">
                        {pkg.nights}
                      </td>
                      <td className="px-5 py-4">
                        {circumstances?.visibility === "total" ? (
                          <Badge tone="total">
                            {formatDuration(circumstances.centralDurationSeconds)}
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted">{t.common.partial}</span>
                        )}
                      </td>
                      <td className="px-5 py-4 font-display text-lg font-semibold text-ink">
                        {formatMoney(pkg.basePricePerPerson, pkg.currency)}
                      </td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-muted">
                        {(detail[pkg.slug]?.bestFor ?? pkg.bestFor).join(" · ")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {notes.map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
