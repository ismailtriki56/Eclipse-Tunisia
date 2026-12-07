"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { nav } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/context/language-context";
import { LanguageSwitcher } from "@/components/language/language-switcher";
import { localePath } from "@/lib/locale-path";


export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { t, locale } = useLanguage();
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const navLabels: Record<string, string> = {
    "/eclipse": t.nav.eclipse,
    "/destinations": t.nav.destinations,
    "/packages": t.nav.journeys,
    "/stays": t.nav.stays,
    "/plan": t.nav.plan,
  };

  const isInnerPage = !isHome;
  const shouldBeSolid = isInnerPage || scrolled;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    lastFocusedRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
      if (e.key === "Tab" && open && navRef.current) {
        const focusableElements = navRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    },
    [open, closeMenu]
  );

  const headerClassName = cn(
    "fixed top-0 left-0 right-0 z-[100] h-[92px] transition-all duration-300",
    shouldBeSolid
      ? "bg-ivory border-b border-line text-navy"
      : "bg-transparent text-white",
    isHome && !shouldBeSolid && "absolute"
  );

  const logoClassName = cn(
    "font-display font-medium tracking-[0.04em] text-[26px] transition-colors duration-300",
    shouldBeSolid ? "text-navy" : "text-white"
  );

  const navLinkClassName = cn(
    "text-[14px] font-medium tracking-[0.06em] transition-colors duration-200",
    shouldBeSolid
      ? "text-navy hover:text-gold"
      : "text-white hover:text-gold"
  );

  if (!mounted) {
    return (
      <header
        ref={headerRef}
        className={cn(headerClassName, "opacity-0")}
        aria-hidden="true"
      />
    );
  }

  return (
    <header
      ref={headerRef}
      className={headerClassName}
      role="banner"
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-10">
        <Link
          href={localePath(locale, "/")}
          className={logoClassName}
          aria-label={t.header.logo}
        >
          {t.header.logo}
        </Link>

        <nav
          ref={navRef}
          aria-label={t.header.primaryNav}
          className={cn(
            "hidden xl:block",
            shouldBeSolid ? "" : ""
          )}
          onKeyDown={handleKeyDown}
        >
          <ul className="flex items-center gap-[34px]">
            {nav.map((item) => {
              const href = item.href as string;
              const localized = localePath(locale, href);
              const active =
                pathname === localized || pathname.startsWith(localized + "/");
              return (
                <li key={href}>
                  <Link
                    href={localized}
                    aria-current={active ? "page" : undefined}
                    className={cn(navLinkClassName, active && "text-gold")}
                  >
                    {navLabels[href] || href}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageSwitcher className="text-[12px] font-medium tracking-[0.18em]" />
          <ButtonLink
            href="/plan"
            size="sm"
            variant="gold"
            className="h-10 px-5"
          >
            {t.header.planTrip}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher className="text-[12px] font-medium tracking-[0.18em]" />
          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-[2px] transition-colors duration-200",
              shouldBeSolid
                ? "border border-line text-navy hover:bg-sand"
                : "border border-white/70 text-white hover:bg-white/12"
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => {
              lastFocusedRef.current = document.activeElement as HTMLElement;
              setOpen((value) => !value);
            }}
            onKeyDown={handleKeyDown}
          >
            <span className="sr-only">{t.header.menu}</span>
            <div className="space-y-1.5">
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-transform duration-200",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-current transition-transform duration-200",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className={cn(
            "xl:hidden border-t transition-opacity duration-200",
            shouldBeSolid ? "border-line bg-ivory" : "border-white/20 bg-navy-deep/95 backdrop-blur"
          )}
          role="navigation"
          aria-label={t.header.mobileNav}
        >
          <div className="px-5 py-4">
            <ul className="flex flex-col gap-1">
              {nav.map((item) => {
                const href = item.href as string;
                const localized = localePath(locale, href);
                const active =
                  pathname === localized || pathname.startsWith(localized + "/");
                return (
                  <li key={href}>
                    <Link
                      href={localized}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                      className={cn(
                        "block px-3 py-3 text-base font-medium transition-colors duration-200",
                        shouldBeSolid
                          ? "text-navy hover:bg-sand hover:text-gold"
                          : "text-white hover:bg-white/10 hover:text-gold",
                        active && "text-gold"
                      )}
                    >
                      {navLabels[href] || href}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4">
              <ButtonLink
                href="/plan"
                variant="gold"
                size="sm"
                className="w-full"
                onClick={closeMenu}
              >
                {t.header.planTrip}
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}