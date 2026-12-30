import Link from "next/link";
import { Artykul, metaPoradnika } from "@/components/Artykul";
import { Elevation } from "@/components/Elevation";
import { CENNIK, STANDARDY, SZYBKA } from "@/content/cennik";
import { makeModule as M, fitToWall, type Design } from "@/lib/projekt/model";
import { DEFAULT_ROOM, template } from "@/lib/projekt/templates";
import { szybkaWycena, wycenaProjektu, zakresTekst, zl } from "@/lib/wycena/cena";

const S = "ile-kosztuje-szafa-na-wymiar";
export const metadata = metaPoradnika(S);
const baza = template("szafa", { ...DEFAULT_ROOM.szafa, w: 2000 }), c = SZYBKA.szafa.ceny;
const uklad = (drawers: number): Design => fitToWall({ ...baza, modules: [M({ h: 2400, d: 600, w: 1000, doors: 2, rod: true, shelves: 1 }), M({ h: 2400, d: 600, w: 1000, doors: 2, drawers, drawerH: 200, shelves: drawers ? 3 : 6 })] });

export default function Page() {
  return (
    <Artykul slug={S} lead={`Szafa z drzwiami otwieranymi kosztuje orientacyjnie od ${zl(c.podstawowy[0])} do ${zl(c.premium[1])} zł za metr szerokości, z montażem. Najwięcej zmieniają fronty i liczba szuflad.`}
      cta={{ h: "Policz swoją szafę", p: "Szerokość wnęki, rodzaj drzwi i standard. Bez podawania telefonu.", href: "/wycena/?co=szafa", label: "Policz cenę" }}>
      <h2>Przykład: wnęka 200 cm</h2>
      <p>Wysokość 240 cm, głębokość 60 cm, po lewej drążek, po prawej drzwi z półkami, a pod nimi trzy szuflady.</p>
      <Elevation design={uklad(3)} dims label="Szafa 200 cm, rysunek z wymiarami" />
      <div className="scrollx"><table className="ptable"><thead><tr><th scope="col">Standard</th><th scope="col">Drzwi otwierane</th><th scope="col">Drzwi przesuwne</th></tr></thead>
        <tbody>{STANDARDY.map((x) => <tr key={x.id}><th scope="row">{x.nazwa}</th>{[false, true].map((p) => <td className="nowrap" key={String(p)} data-l={p ? "Drzwi przesuwne" : "Drzwi otwierane"}>{zakresTekst(szybkaWycena({ mebel: "szafa", szer: 2000, przesuwne: p, standard: x.id, vat: 8 }))}</td>)}</tr>)}</tbody></table></div>
      <p className="note">Obliczone kalkulatorem z tej strony na podstawie {CENNIK.zatwierdzone ? "naszych stawek" : "średnich cen rynkowych"}, {CENNIK.stan}, z VAT 8% i montażem. To nie jest oferta.</p>
      <h2>Drzwi przesuwne czy otwierane</h2>
      <p>Otwierane są tańsze i odsłaniają całe wnętrze, ale potrzebują miejsca przed szafą, mniej więcej tyle, ile mają szerokości. Przesuwne sprawdzają się w wąskim przedpokoju. Zawsze zasłaniają część szafy, a tor zabiera kilka centymetrów głębokości.</p>
      <h2>Półki czy szuflady</h2>
      <p>Ta sama szafa w standardzie Komfort kosztuje {zakresTekst(wycenaProjektu(uklad(0), "komfort")!)} z samymi półkami i {zakresTekst(wycenaProjektu(uklad(6), "komfort")!)} z sześcioma szufladami. Szuflady opłacają się nisko, tam gdzie na półce trzeba by klękać.</p>
      <h2>Ile miejsca na wieszanie</h2>
      <ul><li>koszule i marynarki: około 100 cm wysokości,</li><li>sukienki i płaszcze: od 140 cm w górę,</li><li>głębokość pod drążek: co najmniej 55 cm wewnątrz.</li></ul>
      <h2>Wnęka rzadko jest równa</h2>
      <p>Zmierz szerokość na dole, w środku i na górze. Do wstępnej wyceny wpisz najmniejszy wynik. Różnicę zakrywa listwa docinana przy montażu.</p>
      <p>Masz skos? Zobacz <Link href="/poradnik/zabudowa-pod-skosami/">jak zmierzyć zabudowę pod dachem</Link>. Resztę szafy ułożysz w <Link href="/projektuj/?typ=szafa&w=2000">edytorze 3D</Link>.</p>
    </Artykul>
  );
}
