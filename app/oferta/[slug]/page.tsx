import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { Elevation } from "@/components/Elevation";
import { USLUGI } from "@/content/oferta";
import { template } from "@/lib/projekt/templates";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => USLUGI.map((u) => ({ slug: u.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params, u = USLUGI.find((x) => x.slug === slug)!;
  return { title: `${u.nazwa}, Sierpc i Płock`, description: u.opis.slice(0, 155), alternates: { canonical: `/oferta/${slug}/` }, openGraph: { images: [`/img/${u.foto}.webp`] } };
}

export default async function Usluga({ params }: P) {
  const { slug } = await params, u = USLUGI.find((x) => x.slug === slug);
  if (!u) notFound();
  return (
    <>
      <div className="container page">
        <div className="svc">
          <div className="page__head"><h1>{u.nazwa}</h1><p className="lead">{u.lead}</p><p>{u.opis}</p>
            <div className="actions"><Link className="btn" href={`/projektuj/?typ=${u.typ}`}>Zaprojektuj</Link><Link className="btn btn--quiet" href="/kontakt/">Zapytaj o wycenę</Link></div></div>
          <div><span className="photo"><img src={`/img/${u.foto}.webp`} width={660} height={440} alt={u.alt} /></span><p className="note">Zdjęcie poglądowe.</p></div>
        </div>
        <section className="decide" aria-labelledby="ust"><h2 id="ust">Co ustalamy przed wyceną</h2><dl>{u.ustalamy.map((x) => <div key={x.co}><dt>{x.co}</dt><dd>{x.po}</dd></div>)}</dl></section>
        <section className="try" aria-labelledby="try">
          <div><h2 id="try">Zacznij od tego układu</h2><p>Wpisz szerokość swojej ściany, a szafki dopasują się same.</p><Link className="btn btn--quiet" href={`/projektuj/?typ=${u.typ}`}>Otwórz układ</Link></div>
          <Elevation design={template(u.typ)} dims label={`Przykładowy układ: ${u.nazwa.toLowerCase()}, rysunek z wymiarami`} />
        </section>
      </div>
      <ContactBand />
    </>
  );
}
