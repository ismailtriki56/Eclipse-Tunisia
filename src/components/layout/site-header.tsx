"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Logo } from "./logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/context/language-context";
import { LanguageSwitcher } from "@/components/language/language-switcher";
import { localePath } from "@/lib/locale-path";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t, locale } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary nav: 5 items only
  const primaryNav = [
    { href: "/eclipse", label: t.nav.eclipse },
    { href: "/destinations", label: t.nav.destinations },
    { href: "/packages", label: t.nav.packages },
    { href: "/stays", label: t.nav.stays },
    { href: "/plan", label: t.header.planTrip },
  ];

  // Secondary nav items moved to footer/more menu
  const secondaryNav = [
    { href: "/flights", label: t.nav.flights },
    { href: "/explorer", label: t.nav.explorer },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/safety", label: t.nav.safety },
  ];

  const headerClass = cn(
    "sticky top-0 z-50 transition-all duration-300",
    scrolled
      ? "bg-ivory border-b border-line"
      : "bg-transparent border-b border-transparent",
  );

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label={t.header.primaryNav} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const localized = localePath(locale, item.href);
              const active =
                pathname === localized ||
                pathname.startsWith(localized + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={localized}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
                      active ? "text-navy" : "text-muted hover:text-navy",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-3.5 -bottom-px h-px bg-gold"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <ButtonLink href="/plan" size="sm" variant="primary">
            {t.header.planTrip}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line text-navy transition-colors hover:border-navy"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{t.header.menu}</span>
            <div className="space-y-1.5">
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-transform",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-opacity",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-transform",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-ivory xl:hidden">
          <nav aria-label={t.header.mobileNav} className="px-5 py-4">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => {
                const localized = localePath(locale, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={localized}
                      onClick={() => setOpen(false)}
                      className="block rounded-[2px] px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-black/5"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              {secondaryNav.map((item) => {
                const localized = localePath(locale, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={localized}
                      onClick={() => setOpen(false)}
                      className="block rounded-[2px] px-3 py-3 text-base font-medium text-muted transition-colors hover:text-navy hover:bg-black/5"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 px-1">
              <ButtonLink
                href="/plan"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {t.header.planTrip}
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
