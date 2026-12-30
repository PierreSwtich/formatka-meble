"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { CENNIK, SZYBKA, type Mebel } from "@/content/cennik";
import { szybkaWycena, zakresTekst, zl } from "@/lib/wycena/cena";
import { Wymiar } from "./Wymiar";

/** Cena od pierwszego ekranu: od najtańszego standardu do najdroższego, bez podawania danych. */
export function QuickBar() {
  const id = useId();
  const [mebel, setMebel] = useState<Mebel>("kuchnia");
  const [szer, setSzer] = useState(SZYBKA.kuchnia.start);
  const z = szybkaWycena({ mebel, szer, standard: "komfort", vat: 8 });
  const od = szybkaWycena({ mebel, szer, standard: "podstawowy", vat: 8 }).od;
  return (
    <div className="quick">
      <div className="container quick__in">
        <div><label htmlFor={id}>Co ma powstać</label>
          <select id={id} value={mebel} onChange={(e) => { const m = e.target.value as Mebel; setMebel(m); setSzer(SZYBKA[m].start); }}>{(Object.keys(SZYBKA) as Mebel[]).map((k) => <option key={k} value={k}>{SZYBKA[k].nazwa}</option>)}</select></div>
        <Wymiar label="Szerokość ściany" value={szer} limits={SZYBKA[mebel].szer} onChange={setSzer} />
        {CENNIK.pokazuj && <div aria-live="polite"><span className="quick__l">Orientacyjnie, standard Komfort z montażem</span><span className="price" title={`Standard podstawowy od ${zl(od)} zł`}>{zakresTekst(z)}</span></div>}
        <Link className="btn btn--quiet" href={`/wycena/?co=${mebel}&w=${szer}`} prefetch={false}>{CENNIK.pokazuj ? "Zobacz, co jest w cenie" : "Zapytaj o cenę"}</Link>
      </div>
    </div>
  );
}
