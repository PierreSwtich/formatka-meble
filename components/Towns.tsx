import Link from "next/link";
import { MIASTA, STREFY, type Strefa } from "@/content/miasta";
import { STRONY_MIAST } from "@/content/strony-miast";
import { OBSZAR } from "@/content/zasady";

/** Miasta spoza content/zasady.ts nie są obiecywane: pokazujemy je tylko na stronie obszaru, ze strefą B lub C. */
export function Towns({ strefy }: { strefy?: Strefa[] }) {
  const lista = MIASTA.filter((m) => (!strefy || strefy.includes(m.strefa)) && (strefy ? OBSZAR.includes(m.nazwa) : true));
  return (
    <div className="scrollx"><table className="towns">
      <thead><tr><th scope="col">Miasto</th><th scope="col">Od Sierpca</th>{!strefy && <th scope="col">Jak zaczynamy</th>}</tr></thead>
      <tbody>{lista.map((m) => { const s = STRONY_MIAST.find((x) => x.miasto === m.nazwa && x.indeksuj); return <tr key={m.nazwa}><th scope="row">{s ? <Link href={`/${s.slug}/`}>{m.nazwa}</Link> : m.nazwa}</th><td className="num">{m.km ? `${m.km} km, ${m.min} min` : "na miejscu"}</td>{!strefy && <td>{STREFY[m.strefa]}</td>}</tr>; })}</tbody>
    </table></div>
  );
}
