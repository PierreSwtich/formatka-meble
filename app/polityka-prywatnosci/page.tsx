import type { Metadata } from "next";
import { AKTUALIZACJA, POLITYKA } from "@/content/polityka";

export const metadata: Metadata = { title: "Polityka prywatności", description: "Jakie dane zbiera Formatka Meble, po co, jak długo je trzyma i jakie masz prawa.", alternates: { canonical: "/polityka-prywatnosci/" } };

export default function Polityka() {
  return (
    <article className="container page"><div className="legal"><h1>Polityka prywatności</h1>
      <p>Obowiązuje od: {AKTUALIZACJA}</p>
      {POLITYKA.map((s) => (
        <section key={s.tytul}><h2>{s.tytul}</h2>
          {s.tresc.map((t, i) => (typeof t === "string" ? <p key={i}>{t}</p> : <ul key={i}>{t.map((x) => <li key={x}>{x}</li>)}</ul>))}
        </section>
      ))}
    </div></article>
  );
}
