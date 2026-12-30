import Link from "next/link";
import { Artykul, Wiz, metaPoradnika } from "@/components/Artykul";

const S = "jak-zmierzyc-kuchnie";
export const metadata = metaPoradnika(S);

export default function Page() {
  return (
    <Artykul slug={S} lead="Do wyceny wystarczy miarka, kartka i dziesięć minut. Dokładny pomiar przed produkcją i tak robimy sami."
      cta={{ h: "Masz już wymiary?", p: "Wpisz szerokość ściany, a szafki ułożą się same.", href: "/projektuj/?typ=kuchnia", label: "Otwórz edytor" }}>
      <Wiz n="pomiar" alt="Miarka rozłożona na podłodze wzdłuż ściany pustego pokoju" />
      <h2>1. Szerokość w trzech miejscach</h2>
      <p>Zmierz ścianę przy podłodze, na wysokości blatu (około 90 cm) i pod sufitem. Zapisz wszystkie trzy wyniki. Do projektu wpisz najmniejszy, bo szafki muszą przejść w najwęższym miejscu.</p>
      <h2>2. Wysokość</h2>
      <p>Zmierz od podłogi do sufitu po lewej i po prawej stronie. Jeśli podłoga nie jest gotowa, dopisz grubość wylewki, paneli lub płytek.</p>
      <h2>3. Okno i drzwi</h2>
      <p>Zapisz odległość okna od rogu, jego szerokość oraz wysokość parapetu od podłogi. Blat ma zwykle około 90 cm, więc parapet na 85 cm to ważna informacja. Sprawdź też, ile miejsca potrzebuje otwarte skrzydło.</p>
      <h2>4. Woda, prąd, gaz i wentylacja</h2>
      <ul><li>odpływ i zawory: odległość od rogu i od podłogi,</li><li>gniazdka i wypust do płyty: odległość od rogu i od podłogi,</li><li>gaz: miejsce zaworu,</li><li>kratka wentylacyjna: wysokość i odległość od rogu. Nie wolno jej zabudować.</li></ul>
      <h2>5. Kąty</h2>
      <p>W rogu odmierz 60 cm na jednej ścianie i 80 cm na drugiej. Między tymi punktami po skosie powinno być dokładnie 100 cm. Jeśli jest więcej lub mniej, róg nie ma 90 stopni i trzeba to uwzględnić przy blacie.</p>
      <h2>6. Zdjęcia</h2>
      <p>Zrób jedno zdjęcie każdej ściany na wprost i jedno z rogu. Przydają się bardziej niż opis. Możesz je dołączyć do <Link href="/wycena/?co=kuchnia">wyceny</Link>.</p>
      <h2>Czego nie robić</h2>
      <p>Nie zamawiaj sprzętów, zanim znasz szerokość szafek, i nie zamawiaj płyt na podstawie własnego pomiaru. Kilka milimetrów różnicy w narożniku wystarczy, żeby szuflada nie wyjechała.</p>
    </Artykul>
  );
}
