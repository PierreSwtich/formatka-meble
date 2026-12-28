"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FIRMA } from "@/content/firma";

const LINKS = [
  { href: "/oferta/", label: "Oferta" },
  { href: "/portfolio/", label: "Opinie i inspiracje" },
  { href: "/faq/", label: "Pytania" },
  { href: "/kontakt/", label: "Kontakt" },
];

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { menu.current?.removeAttribute("open"); }, [path]);
  const cur = (h: string) => (path.startsWith(h.slice(0, -1)) ? ("page" as const) : undefined);
  return (
    <header className={`top${path === "/" ? " top--wall" : ""}`}>
      <div className="container top__in">
        <Link href="/" className="top__logo" aria-label="Formatka Meble, strona główna"><img src="/img/logo.webp" width={400} height={397} alt="" /></Link>
        <nav className="top__nav" aria-label="Główna">
          {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={cur(l.href)}>{l.label}</Link>)}
          <Link className="btn btn--small" href="/projektuj/" aria-current={cur("/projektuj/")}>Zaprojektuj wnętrze</Link>
        </nav>
        <details className="top__menu" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Menu mobilne">
            <Link href="/projektuj/">Zaprojektuj wnętrze</Link>
            {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={cur(l.href)}>{l.label}</Link>)}
            <a href={FIRMA.telefony[0].href}>Zadzwoń: {FIRMA.telefony[0].label}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
