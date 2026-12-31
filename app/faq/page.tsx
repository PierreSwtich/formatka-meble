import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Crumbs } from "@/components/Ld";
import { FaqList } from "@/components/FaqList";
import { FAQ } from "@/content/faq";

export const metadata: Metadata = { title: { absolute: "Meble na wymiar: pytania i odpowiedzi | Formatka Meble" }, description: "Ile się czeka, gdzie dojeżdżamy, co przygotować do wyceny i jak działa projektowanie na stronie. Krótkie odpowiedzi pracowni z Sierpca.", alternates: { canonical: "/faq/" } };

export default function Faq() {
  return (
    <>
      <div className="container page">
        <Crumbs items={[["/faq/", "Pytania i odpowiedzi"]]} />
        <div className="page__head"><h1>Pytania i odpowiedzi</h1></div>
        <div className="faq-page">{FAQ.map((g) => <section key={g.grupa}><h2>{g.grupa}</h2><FaqList items={g.pytania} /></section>)}</div>
      </div>
      <ContactBand />
    </>
  );
}
