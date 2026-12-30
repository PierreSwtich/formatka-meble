import Link from "next/link";
import { Artykul, Wiz, metaPoradnika } from "@/components/Artykul";
import { Elevation } from "@/components/Elevation";
import { CENNIK, OPIS_VAT, POZA_CENA, STANDARDY, SZYBKA } from "@/content/cennik";
import { makeSpec } from "@/lib/projekt/spec";
import { template } from "@/lib/projekt/templates";
import { wycenaProjektu, zakresTekst, zl } from "@/lib/wycena/cena";

const S = "ile-kosztuje-kuchnia-na-wymiar";
export const metadata = metaPoradnika(S);
const d = template("kuchnia"), s = makeSpec(d), pl = (n: number) => String(n).replace(".", ","), c = SZYBKA.kuchnia.ceny;

export default function Page() {
  return (
    <Artykul slug={S} lead={`Orientacyjnie od ${zl(c.podstawowy[0])} do ${zl(c.premium[1])} zł za metr ściany, z blatem i montażem. Różnicę robią głównie fronty, blat i liczba szuflad.`}
      cta={{ h: "Policz swoją kuchnię", p: "Podaj szerokość ściany i standard. Wynik widać od razu.", href: "/wycena/?co=kuchnia", label: "Policz cenę" }}>
      <h2>Jedna kuchnia, trzy ceny</h2>
      <p>Weźmy ścianę 360 cm: szafki dolne z szufladami, zlew, piekarnik, wysoki słupek i szafki wiszące. Układ jest ten sam, zmieniają się tylko materiały.</p>
      <Elevation design={d} dims label="Kuchnia 360 cm, rysunek z wymiarami szafek" />
      <div className="scrollx"><table className="ptable"><thead><tr><th scope="col">Standard</th><th scope="col">Materiały</th><th scope="col">Cena brutto</th></tr></thead>
        <tbody>{STANDARDY.map((x) => <tr key={x.id}><th scope="row">{x.nazwa}</th><td>{x.opis}</td><td className="nowrap">{zakresTekst(wycenaProjektu(d, x.id)!)}</td></tr>)}</tbody></table></div>
      <p className="note">Obliczone kalkulatorem z tej strony na podstawie {CENNIK.zatwierdzone ? "naszych stawek" : "średnich cen rynkowych"}, {CENNIK.stan}. To nie jest oferta.</p>
      <h2>Z czego składa się cena</h2>
      <p>Ta kuchnia potrzebuje mniej więcej:</p>
      <ul><li>{pl(s.boardM2)} m² płyty na korpusy i półki,</li><li>{pl(s.frontM2)} m² frontów,</li><li>{s.slides} kompletów prowadnic i {s.hinges} zawiasów,</li><li>{pl(s.worktopMb)} m blatu i {pl(Math.round(s.edgeMb))} m okleiny.</li></ul>
      <p>Do tego dochodzi praca w warsztacie, transport i montaż. Korpusy są w każdym standardzie podobne. Fronty lakierowane kosztują kilka razy więcej niż laminowane, a blat z konglomeratu kilka razy więcej niż laminowany.</p>
      <h2>Co najbardziej podnosi cenę</h2>
      <ul><li><b>Szuflady zamiast drzwi.</b> Wygodniejsze, ale każda to osobna prowadnica, front i skrzynka.</li><li><b>Fronty do sufitu.</b> Więcej metrów i dłuższe drzwi z większą liczbą zawiasów.</li><li><b>Fronty frezowane i fornir.</b> Więcej pracy przy każdym elemencie.</li><li><b>Kamień i konglomerat.</b> Osobny pomiar i osobna ekipa.</li></ul>
      <Wiz n="detal" alt="Zbliżenie na wysuniętą szufladę w orzechu obok burgundowych frontów" />
      <h2>Gdzie można oszczędzić</h2>
      <ul><li>Szuflady tylko tam, gdzie sięgasz codziennie, a w narożnikach i pod zlewem drzwi.</li><li>Lakier na frontach na wysokości oczu, laminat na pozostałych.</li><li>Powtarzalne szerokości szafek zamiast kilku jednorazowych.</li></ul>
      <p>Na zawiasach i prowadnicach lepiej nie oszczędzać. To one pracują przy każdym otwarciu.</p>
      <h2>O co zapytać przy porównywaniu ofert</h2>
      <p>Najtańsza wycena bywa po prostu krótsza. Sprawdź, czy obejmuje blat, montaż, dowóz i VAT. W naszym kalkulatorze poza ceną są: {POZA_CENA.join(", ")}.</p>
      <p>{OPIS_VAT}</p>
      <p>Najłatwiej porównać firmy, wysyłając wszystkim ten sam rysunek. <Link href="/projektuj/?typ=kuchnia">Ułóż go w edytorze</Link> i pobierz jako PDF.</p>
    </Artykul>
  );
}
