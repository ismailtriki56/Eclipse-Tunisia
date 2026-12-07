"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/context/language-context";
import { localePath } from "@/lib/locale-path";

type Variant = "gold" | "ghost" | "outline" | "navy";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold tracking-[0.04em] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  gold: "bg-[var(--color-gold)] text-[var(--color-navy)] hover:bg-[var(--color-gold-hover)]",
  ghost: "border border-white/70 text-white hover:bg-white/12",
  outline: "border border-[var(--color-navy)] text-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-[var(--color-ivory)]",
  navy: "bg-[var(--color-navy)] text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4.5 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "gold",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "gold",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href">) {
  const { locale } = useLanguage();
  return (
    <Link
      href={localePath(locale, href)}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}