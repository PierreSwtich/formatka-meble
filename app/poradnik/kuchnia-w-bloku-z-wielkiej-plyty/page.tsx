import Link from "next/link";
import { Artykul, metaPoradnika } from "@/components/Artykul";
import { Elevation } from "@/components/Elevation";
import { cm } from "@/lib/projekt/model";
import { DEFAULT_ROOM, template } from "@/lib/projekt/templates";
import { wycenaProjektu, zakresTekst } from "@/lib/wycena/cena";
import { CENNIK } from "@/content/cennik";

const S = "kuchnia-w-bloku-z-wielkiej-plyty";
export const metadata = metaPoradnika(S);
const UKLADY = [
  { w: 1800, p: "Zlew, piekarnik pod płytą i jedna szafka z szufladami. Lodówka stoi zwykle na drugiej ścianie. Szafki wiszące warto pociągnąć do sufitu, bo to jedyne dodatkowe miejsce." },
  { w: 2400, p: "Mieści się pełny ciąg: szuflady, zlew, piekarnik i wysoki słupek. Przy wolnostojącej lodówce zamień słupek na wolne miejsce." },
  { w: 3000, p: "Zostaje miejsce na szerszą szafkę z szufladami, czyli dłuższy kawałek blatu między zlewem a płytą." },
];

export default function Page() {
  return (
    <Artykul slug={S} lead="Kuchnie w starszych blokach są małe, ale powtarzalne. Większość da się ułożyć w jednym z trzech wariantów."
      cta={{ h: "Sprawdź na swojej ścianie", p: "Otwórz układ i zmień szerokość na własną.", href: "/projektuj/?typ=kuchnia&w=2400", label: "Otwórz edytor" }}>
      <h2>Na co uważać</h2>
      <ul><li><b>Pion i odpływ.</b> Zlew najlepiej zostawić blisko nich. Dalekie przesunięcie wymaga spadku rury i często podniesienia szafek.</li><li><b>Kratka wentylacyjna.</b> Musi zostać odsłonięta. Okap z wyciągiem do wspólnego kanału uzgodnij najpierw ze spółdzielnią.</li><li><b>Gaz.</b> Przeróbkę instalacji robi uprawniony instalator, a zawór musi być dostępny.</li><li><b>Ściany.</b> Przed zawieszeniem szafek trzeba sprawdzić, z czego są i jakie kołki utrzymają obciążenie.</li><li><b>Kąty.</b> Zmierz ścianę w trzech miejscach. Różnicę zakrywa blenda docinana na budowie.</li></ul>
      {UKLADY.map((u) => { const d = template("kuchnia", { ...DEFAULT_ROOM.kuchnia, w: u.w, h: 2500 }); return (
        <section key={u.w}><h2>Ściana {cm(u.w)} cm</h2><p>{u.p}</p><Elevation design={d} dims label={`Kuchnia ${cm(u.w)} cm, rysunek z wymiarami szafek`} />
          <p>{CENNIK.pokazuj && <>Standard podstawowy: {zakresTekst(wycenaProjektu(d, "podstawowy")!)} z montażem. </>}<Link href={`/projektuj/?typ=kuchnia&w=${u.w}`}>Otwórz układ {cm(u.w)} cm w 3D</Link></p></section>
      ); })}
      <p className="note">Kwoty są orientacyjne{CENNIK.zatwierdzone ? "" : " i oparte na średnich cenach rynkowych"}. Nie obejmują sprzętów ani prac instalacyjnych.</p>
      <h2>Co zyskuje małą kuchnię</h2>
      <ul><li>szuflady zamiast półek w szafkach dolnych,</li><li>zmywarka 45 cm, jeśli mieszkasz sam lub we dwoje,</li><li>jeden kolor frontów na dole i na górze,</li><li>oświetlenie pod szafkami, zaplanowane przed płytkami.</li></ul>
      <p>Nie wiesz, od czego zacząć pomiar? Zobacz <Link href="/poradnik/jak-zmierzyc-kuchnie/">jak zmierzyć kuchnię</Link>.</p>
    </Artykul>
  );
}
