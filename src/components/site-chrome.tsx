"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type SiteChromeProps = {
  header: ReactNode;
  floating: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

export function SiteChrome({ header, floating, footer, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/quan-tri");

  return (
    <>
      {!isAdmin && header}
      {children}
      {!isAdmin && floating}
      {!isAdmin && footer}
    </>
  );
}
