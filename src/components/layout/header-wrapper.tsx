"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";

export function HeaderWrapper() {
  const pathname = usePathname();
  const isHome = pathname === "/en" || pathname === "/fr" || pathname === "/ar";

  return <SiteHeader isHome={isHome} />;
}