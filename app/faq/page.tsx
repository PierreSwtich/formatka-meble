import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { FaqList } from "@/components/FaqList";
import { FAQ } from "@/content/faq";

export const metadata: Metadata = { title: "Pytania i odpowiedzi", description: "Termin realizacji, obszar działania, wycena i projektowanie mebli na stronie. Odpowiedzi na najczęstsze pytania.", alternates: { canonical: "/faq/" } };

export default function Faq() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.flatMap((g) => g.pytania).map((p) => ({ "@type": "Question", name: p.q, acceptedAnswer: { "@type": "Answer", text: p.a } })) };
  return (
    <>
      <div className="container page">
        <div className="page__head"><h1>Pytania, które słyszymy najczęściej</h1></div>
        <div className="faq-page">{FAQ.map((g) => <section key={g.grupa}><h2>{g.grupa}</h2><FaqList items={g.pytania} /></section>)}</div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </div>
      <ContactBand />
    </>
  );
}
