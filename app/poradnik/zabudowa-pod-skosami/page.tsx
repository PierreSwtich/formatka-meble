import Link from "next/link";
import { Artykul, Wiz, metaPoradnika } from "@/components/Artykul";

const S = "zabudowa-pod-skosami";
export const metadata = metaPoradnika(S);

export default function Page() {
  return (
    <Artykul slug={S} lead="O tym, co zmieści się pod dachem, decydują trzy wymiary. Zmierz je, a będzie można rozmawiać o cenie."
      cta={{ h: "Pokaż nam skos", p: "Edytor rysuje na razie proste ściany. Zdjęcie i trzy wymiary wystarczą, żeby projektant zrobił szkic.", href: "/projektuj/?start=zdjecie", label: "Wyślij zdjęcie" }}>
      <h2>Trzy wymiary skosu</h2>
      <svg viewBox="0 0 720 400" role="img" aria-label="Przekrój poddasza: A to wysokość ścianki kolankowej, B wysokość pomieszczenia, C długość odcinka, na którym sufit opada" style={{ width: "100%", height: "auto" }}>
        <g fill="none" stroke="var(--color-ink)" strokeWidth="2"><path d="M80 340H640V60H360L80 230Z" fill="var(--color-white)" /></g>
        <path d="M150 340V206L360 78V340Z" fill="var(--color-accent)" opacity="0.9" /><g stroke="var(--color-on-deep)" strokeWidth="1.5"><path d="M220 340V163M290 340V121" /></g>
        <g fill="none" stroke="var(--color-ink)" strokeWidth="1"><path d="M50 230V340M40 230H60M40 340H60M670 60V340M660 60H680M660 340H680M80 372H360M80 362V382M360 362V382" /></g>
        <g fontSize="22" fontWeight="600" fill="var(--color-ink)" textAnchor="middle"><text x="24" y="292">A</text><text x="698" y="207">B</text><text x="220" y="396">C</text></g>
      </svg>
      <ul><li><b>A: ścianka kolankowa.</b> Wysokość od podłogi do miejsca, w którym zaczyna się skos.</li><li><b>B: pełna wysokość.</b> Od podłogi do sufitu tam, gdzie jest już płaski.</li><li><b>C: długość opadania.</b> Odległość po podłodze między tymi miejscami.</li></ul>
      <p>Każdy zmierz na obu końcach ściany. Kąt wyliczymy sami. Dachy rzadko są idealnie równe, więc dwa wyniki mówią więcej niż jeden.</p>
      <h2>Co gdzie zmieścić</h2>
      <ul><li><b>Do około 80 cm:</b> szuflady i niskie szafki, które wysuwają się do przodu.</li><li><b>80–140 cm:</b> półki, kosze na pranie, rzeczy sezonowe.</li><li><b>Od 140 cm:</b> drążek na ubrania. Płaszcze wieszaj w najwyższym miejscu.</li></ul>
      <Wiz n="skos" alt="Szafa docięta do skosu dachu z otwartą częścią na półki" />
      <h2>Drzwi pod skosem</h2>
      <p>Skośny front otwierany jest możliwy, ale zawiasy muszą być na dłuższym, pionowym boku. Drzwi przesuwne działają, gdy górna szyna biegnie poziomo, czyli przed skosem albo pod nim. Jeśli szafa stoi bokiem do skosu, często najprostsze są zwykłe drzwi o malejącej wysokości.</p>
      <h2>Kuchnia na poddaszu</h2>
      <p>Szafki dolne mieszczą się pod większością skosów, jeśli ścianka kolankowa ma co najmniej 90 cm. Płytę i zlew ustaw tam, gdzie możesz stać prosto. Zamiast szafek wiszących lepiej sprawdza się wysoki słupek na pełnej ścianie.</p>
      <h2>Dlaczego to kosztuje więcej</h2>
      <p>Skośne elementy trzeba ciąć i oklejać pojedynczo, a płyta daje więcej odpadu. Dlatego nasz kalkulator nie liczy skosów. Podajemy cenę po obejrzeniu zdjęcia i wymiarów. <Link href="/kontakt/">Napisz do nas</Link> albo <Link href="/umow-pomiar/">umów pomiar</Link>.</p>
    </Artykul>
  );
}
