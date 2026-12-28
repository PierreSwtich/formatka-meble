import Link from "next/link";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__in">
        <div className="foot__firm">
          <p className="foot__name">Formatka Meble</p>
          <p className="foot__line">{FIRMA.adres}, {FIRMA.miasto}</p>
          <p className="foot__line">Biuro czynne: {FIRMA.godziny}</p>
          <p className="foot__line">{FIRMA.firma}, <span className="nowrap">NIP {FIRMA.nip}</span></p>
        </div>
        <ul className="foot__list">
          {FIRMA.telefony.map((t) => <li key={t.href}><a href={t.href}>{t.label}</a></li>)}
          <li><a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a></li>
          <li><a href={FIRMA.facebook}>Facebook</a></li>
        </ul>
        <ul className="foot__list">
          {USLUGI.map((u) => <li key={u.slug}><Link href={`/oferta/${u.slug}/`}>{u.nazwa}</Link></li>)}
        </ul>
        <ul className="foot__list">
          <li><Link href="/projektuj/">Zaprojektuj wnętrze</Link></li>
          <li><Link href="/zasady/">Zasady współpracy</Link></li>
          <li><Link href="/faq/">Pytania i odpowiedzi</Link></li>
          <li><Link href="/kontakt/">Kontakt i wycena</Link></li>
          <li><Link href="/polityka-prywatnosci/">Polityka prywatności</Link></li>
        </ul>
      </div>
    </footer>
  );
}
