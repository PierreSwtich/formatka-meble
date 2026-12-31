import Link from "next/link";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
import { STRONY_MIAST } from "@/content/strony-miast";
import { UstawieniaCookies } from "./Zgoda";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__in">
        <div className="foot__firm">
          <Link href="/" className="mark"><i aria-hidden="true" />Formatka Meble</Link>
          <p className="foot__line">{FIRMA.adres}, {FIRMA.miasto}</p>
          <p className="foot__line">Biuro czynne: {FIRMA.godziny}</p>
          <p className="foot__line">{FIRMA.firma}, <span className="nowrap">NIP {FIRMA.nip}</span></p>
        </div>
        <div className="foot__list"><b>Kontakt</b><ul>
          {FIRMA.telefony.map((t) => <li key={t.href}><a href={t.href}>{t.label}</a></li>)}
          <li><a href={`mailto:${FIRMA.email}`}>{FIRMA.email}</a></li>
          <li><a href={FIRMA.facebook}>Facebook</a></li>
          <li><Link href="/kontakt/">Formularz</Link></li>
        </ul></div>
        <div className="foot__list"><b>Meble</b><ul>{USLUGI.map((u) => <li key={u.slug}><Link href={`/oferta/${u.slug}/`}>{u.nazwa}</Link></li>)}</ul></div>
        <div className="foot__list"><b>Zacznij</b><ul>
          <li><Link href="/wycena/">Policz cenę</Link></li>
          <li><Link href="/projektuj/">Projektuj w 3D</Link></li>
          <li><Link href="/projektuj/?start=zdjecie">Zacznij od zdjęcia</Link></li>
          <li><Link href="/dla-projektantow/">Dla projektantów</Link></li>
          <li><Link href="/umow-pomiar/">Umów pomiar</Link></li>
        </ul></div>
        <div className="foot__list"><b>Warto wiedzieć</b><ul>
          <li><Link href="/obszar-dzialania/">Obszar działania</Link></li>
          {STRONY_MIAST.filter((m) => m.indeksuj).map((m) => <li key={m.slug}><Link href={`/${m.slug}/`}>{m.h1}</Link></li>)}
          <li><Link href="/poradnik/">Poradnik</Link></li>
          <li><Link href="/zasady/">Zasady współpracy</Link></li>
          <li><Link href="/faq/">Pytania</Link></li>
          <li><Link href="/polityka-prywatnosci/">Prywatność</Link></li>
          <UstawieniaCookies />
        </ul></div>
      </div>
    </footer>
  );
}
