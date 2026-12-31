"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { REALIZACJE } from "@/content/realizacje";
import { FIRMA } from "@/content/firma";
import { zapamietajWejscie, zdarzenie } from "@/lib/zdarzenia";

const LINKS = [
  { href: "/oferta/", label: "Oferta" },
  { href: "/projektuj/", label: "Projektuj w 3D" },
  { href: "/portfolio/", label: REALIZACJE.length ? "Realizacje i opinie" : "Opinie klientów" },
  { href: "/poradnik/", label: "Poradnik" },
  { href: "/kontakt/", label: "Kontakt" },
];

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { menu.current?.removeAttribute("open"); }, [path]);
  useEffect(() => {
    zapamietajWejscie();
    const klik = (e: MouseEvent) => { if ((e.target as Element).closest?.('a[href^="tel:"]')) zdarzenie("telefon_klik", { strona: location.pathname }); };
    const zamknij = (e: Event) => {
      const m = menu.current;
      if (!m?.open || (e instanceof KeyboardEvent ? e.key !== "Escape" : m.contains(e.target as Node))) return;
      m.open = false;
      if (e instanceof KeyboardEvent) m.querySelector("summary")?.focus();
    };
    document.addEventListener("click", klik);
    document.addEventListener("click", zamknij);
    document.addEventListener("keydown", zamknij);
    return () => { document.removeEventListener("click", klik); document.removeEventListener("click", zamknij); document.removeEventListener("keydown", zamknij); };
  }, []);
  const cur = (h: string) => (path.startsWith(h.slice(0, -1)) ? ("page" as const) : undefined);
  return (
    <header className="top">
      <div className="container top__in">
        <Link href="/" className="mark" aria-label="Formatka Meble, strona główna"><i aria-hidden="true" />Formatka</Link>
        <nav className="top__nav" aria-label="Główna">
          {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={cur(l.href)}>{l.label}</Link>)}
          <a className="top__tel" href={FIRMA.telefony[0].href}>{FIRMA.telefony[0].label}</a>
          <Link className="btn btn--small" href="/wycena/" aria-current={cur("/wycena/")}>Policz cenę</Link>
        </nav>
        <details className="top__menu" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Menu mobilne">
            {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={cur(l.href)}>{l.label}</Link>)}
            <Link href="/umow-pomiar/">Umów pomiar</Link>
            <a href={FIRMA.telefony[0].href}>Zadzwoń: {FIRMA.telefony[0].label}</a>
            <Link className="btn" href="/wycena/">Policz cenę</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
