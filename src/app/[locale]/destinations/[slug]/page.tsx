import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-shell";
import { Container, Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { destinations, getDestination } from "@/data/destinations";
import { getImage, imageCredit } from "@/data/images";
import { circumstancesFor } from "@/lib/eclipse/destinations";
import { getDictionary, isLocale, defaultLocale, locales, type Locale } from "@/i18n";
import { destinationDetail, destinationText, facilityText } from "@/lib/destination-text";
import { formatPercent, formatNumber } from "@/lib/format";
import { site } from "@/lib/site";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const destination = getDestination(slug);
  if (!destination) return {};
  const dictionary = getDictionary(locale);
  const text = destinationText(dictionary, destination);
  const asset = getImage(destination.imageKey);
  const languages = Object.fromEntries(
    locales.map((item) => [item, `${site.siteUrl}/${item}/destinations/${slug}`]),
  ) as Record<string, string>;

  return {
    metadataBase: new URL(site.siteUrl),
    title: `${text.name} — ${dictionary.destinationPage.detailTitleSuffix}`,
    description: text.summary,
    alternates: {
      canonical: `/${locale}/destinations/${slug}`,
      languages,
    },
    openGraph: {
      title: `${text.name} — ${dictionary.destinationPage.detailTitleSuffix}`,
      description: text.summary,
      type: "website",
      locale:
        locale === "fr" ? "fr_FR" : locale === "ar" ? "ar_TN" : "en_GB",
      url: `/${locale}/destinations/${slug}`,
      siteName: site.name,
      images: [
        {
          url: asset.url,
          width: asset.width,
          height: asset.height,
          alt: asset.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${text.name} — ${dictionary.destinationPage.detailTitleSuffix}`,
      description: text.summary,
      images: [asset.url],
    },
  };
}

function formatTotality(seconds: number | null): string | null {
  if (seconds === null) return null;
  const totalSeconds = Math.round(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const rest = totalSeconds % 60;
  return `${minutes} min ${rest} s`;
}

export default async function DestinationDetailPage({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  const locale = (isLocale(localeParam) ? localeParam : defaultLocale) as Locale;
  const t = getDictionary(locale);
  const destination = getDestination(slug);
  if (!destination) notFound();
  const text = destinationText(t, destination);
  const detail = destinationDetail(t, destination);
  const circumstances = circumstancesFor(destination);
  const asset = getImage(destination.imageKey);
  const totality = formatTotality(circumstances.centralDurationSeconds);
  const isTotal = circumstances.visibility === "total";

  return (
    <>
      <PageHeader
        eyebrow={t.destinations.pageEyebrow}
        title={text.name}
        description={text.summary}
      />

      <Container className="pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <figure className="relative overflow-hidden rounded-2xl bg-sand shadow-card">
            <Image
              src={asset.url}
              alt={text.name}
              width={asset.width}
              height={asset.height}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 bg-gradient-to-t from-navy/70 to-transparent px-5 pb-4 pt-10 text-[0.7rem] text-ivory/80">
              <a
                href={asset.page}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {imageCredit(asset)}
              </a>
              <span>· Wikimedia Commons</span>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-6">
            <Card className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    {text.region}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
                    {t.destinationPage.circumstancesTitle}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {t.destinationPage.computedNote}
                  </p>
                </div>
                {isTotal ? (
                  <Badge tone="total">
                    {t.map.totality} {totality}
                  </Badge>
                ) : (
                  <Badge tone="partial">
                    {t.map.partial} ·{" "}
                    {t.common.covered.replace(
                      "{percent}",
                      formatPercent(circumstances.obscuration, locale),
                    )}
                  </Badge>
                )}
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { label: t.destinationPage.c1, value: circumstances.localTimes.firstContact },
                  { label: t.destinationPage.c2, value: circumstances.localTimes.secondContact },
                  { label: t.destinationPage.maximum, value: circumstances.localTimes.maximum },
                  { label: t.destinationPage.c3, value: circumstances.localTimes.thirdContact },
                  { label: t.destinationPage.c4, value: circumstances.localTimes.fourthContact },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-line px-4 py-3"
                  >
                    <dt className="text-sm text-muted">{item.label}</dt>
                    <dd className="font-mono text-sm text-ink">
                      {item.value ?? "—"}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-navy px-4 py-4 text-ivory">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    {t.destinationPage.magnitude}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold">
                    {formatNumber(circumstances.magnitude, locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                  </p>
                </div>
                <div className="rounded-xl border border-line px-4 py-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    {t.destinationPage.diameterRatio}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">
                    {formatNumber(circumstances.diameterRatio, locale, { minimumFractionDigits: 4, maximumFractionDigits: 4 })}
                  </p>
                </div>
                <div className="rounded-xl border border-line px-4 py-4">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    {t.destinationPage.obscuration}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">
                    {formatPercent(circumstances.obscuration, locale)}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                {t.destinationPage.notesTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {detail.notes.split(/(?<=\.)\s+/).map((note: string) => (
                  <li key={note} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    {note}
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {t.destinationPage.access}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {detail.access}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {t.destinationPage.facilities}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                    {detail.facilities.map((facility) => (
                      <li key={facility}>· {facilityText(t, facility)}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {t.destinationPage.practicalities}
                </p>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                  {detail.practicalities.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/explorer">{t.destinationPage.viewExplorer}</ButtonLink>
                <ButtonLink href="/plan" variant="secondary">
                  {t.destinationPage.addItinerary}
                </ButtonLink>
                <Link
                  href="/destinations"
                  className="text-sm font-medium text-muted transition-colors hover:text-navy"
                >
                  ← {t.destinationPage.allDestinations}
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </>
  );
}




