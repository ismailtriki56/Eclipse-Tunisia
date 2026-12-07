"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import { useLanguage } from "@/context/language-context";
import { localePath } from "@/lib/locale-path";

export function SiteFooter() {
  const { t, locale } = useLanguage();

  const columns = [
    {
      title: t.footer.theEclipse,
      links: [
        { href: "/eclipse", label: t.footer.howEclipseWorks },
        { href: "/explorer", label: t.footer.explorer },
        { href: "/destinations", label: t.footer.destinations },
        { href: "/safety", label: t.footer.safety },
      ],
    },
    {
      title: t.footer.plan,
      links: [
        { href: "/packages", label: t.footer.journeys },
        { href: "/stays", label: t.footer.stays },
        { href: "/flights", label: t.footer.flights },
        { href: "/plan", label: t.footer.requestQuote },
        { href: "/experiences", label: t.footer.experiences, conditional: true },
      ],
    },
    {
      title: t.footer.about,
      links: [
        { href: "/about", label: t.footer.aboutUs },
        { href: "/contact", label: t.footer.contact },
        { href: "/privacy", label: t.footer.privacy },
        { href: "/terms", label: t.footer.terms },
      ],
    },
  ];

  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const legalEntity = process.env.NEXT_PUBLIC_LEGAL_ENTITY;

  return (
    <footer
      className="bg-navy text-[var(--color-footer-text)]"
      style={{ padding: "72px 0 40px" }}
      role="contentinfo"
    >
      <div className="mx-auto w-full max-w-[1280px] px-10">
        <div className="grid gap-[40px] grid-cols-1 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-[300px]">
            <Logo className="text-white" />
            <style jsx>{`
              .logo-link {
                font-size: 28px;
              }
            `}</style>
            <p className="mt-4 text-[14px] leading-[1.7] text-[var(--color-footer-text)]">
              {t.footer.tagline}
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3
                className="eyebrow"
                style={{ color: "var(--color-gold)" }}
              >
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3" style={{ lineHeight: "2.1" }}>
                {column.links.map((link) => {
                  if (link.conditional && !process.env.NEXT_PUBLIC_EXPERIENCES_ENABLED) {
                    return null;
                  }
                  return (
                    <li key={link.href}>
                      <Link
                        href={localePath(locale, link.href)}
                        className="text-[14px] text-[var(--color-footer-text)]/80 transition-colors duration-200 hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-[48px] pt-[24px] border-t"
          style={{
            borderColor: "rgba(217, 169, 79, 0.35)",
          }}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-[#C9BFA8]">
              &copy; {site.copyrightYear} {t.footer.copyright} {t.footer.officialSources}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#C9BFA8]">
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="underline underline-offset-2 hover:text-gold transition-colors"
                >
                  {t.footer.contactEmail}: {contactEmail}
                </a>
              )}
              {legalEntity && (
                <span>{legalEntity}</span>
              )}
              <a
                href={site.nasaEclipseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-gold transition-colors"
              >
                {t.footer.dataSource}: {t.footer.nasa}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}