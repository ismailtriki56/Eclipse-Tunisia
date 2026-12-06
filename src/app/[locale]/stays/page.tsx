import type { Metadata } from "next";
import { PageHeader } from "@/components/page-shell";
import { Container } from "@/components/ui/card";
import { StaysDirectory } from "@/components/stays/stays-directory";
import { stays } from "@/data/stays";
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
    locales.map((item) => [item, `${site.siteUrl}/${item}/stays`]),
  ) as Record<string, string>;

  return {
    metadataBase: new URL(site.siteUrl),
    title: t.stays.title,
    description: t.stays.description,
    alternates: {
      canonical: `/${locale}/stays`,
      languages,
    },
    openGraph: {
      title: t.stays.title,
      description: t.stays.description,
      type: "website",
      locale:
        locale === "fr" ? "fr_FR" : locale === "ar" ? "ar_TN" : "en_GB",
      url: `/${locale}/stays`,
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
      title: t.stays.title,
      description: t.stays.description,
      images: [hero.url],
    },
  };
}

export default async function StaysPage({ params }: Props) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en");

  const facts = [
    { label: t.stays.whatVerified, body: t.stays.whatVerifiedBody },
    { label: t.stays.whatNotShown, body: t.stays.whatNotShownBody },
    { label: t.stays.beforeBook, body: t.stays.beforeBookBody },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t.nav.stays}
        title={t.stays.headerTitle}
        description={t.stays.headerDesc}
      />

      <Container className="py-12 sm:py-16">
        <div className="mb-8 grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-card sm:grid-cols-3 sm:p-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">
                {fact.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">{fact.body}</p>
            </div>
          ))}
        </div>

        <StaysDirectory />

        <p className="mt-8 text-xs leading-relaxed text-muted">
          {t.stays.note.replace("{count}", String(stays.length))}
        </p>
      </Container>
    </>
  );
}
