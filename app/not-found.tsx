import Link from "next/link";
export default function NotFound() {
  return <div className="container page"><div className="page__head"><h1>Tej strony już tu nie ma</h1><p className="lead">Może szukasz oferty albo chcesz coś zaprojektować.</p><div className="actions"><Link className="btn" href="/projektuj/">Zaprojektuj wnętrze</Link><Link className="btn btn--quiet" href="/oferta/">Zobacz ofertę</Link></div></div></div>;
}
