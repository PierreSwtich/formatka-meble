import type { Metadata, Viewport } from "next";
import "@fontsource-variable/brygada-1918";
import "@fontsource-variable/instrument-sans";
import "./site.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Zgoda } from "@/components/Zgoda";
import { FIRMA } from "@/content/firma";
import { OG } from "@/content/og";
import { OBSZAR } from "@/content/zasady";

export const metadata: Metadata = {
  metadataBase: new URL(FIRMA.url),
  title: { default: "Meble na wymiar Sierpc, Płock i okolice | Formatka Meble", template: "%s | Formatka Meble" },
  description: "Kuchnie, szafy, garderoby i łazienki na wymiar z Sierpca. Zaprojektuj zabudowę w przeglądarce, a my ją sprawdzimy, wycenimy, wykonamy i zamontujemy.",
  openGraph: { type: "website", ...OG },
};
export const viewport: Viewport = { themeColor: "#f5f4f2" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": `${FIRMA.url}/#firma`, name: FIRMA.nazwa, url: FIRMA.url, email: FIRMA.email,
  telephone: "+48663448666", logo: `${FIRMA.url}/img/logo.webp`, sameAs: [FIRMA.facebook],
  vatID: FIRMA.nip.replaceAll("-", ""), areaServed: [...OBSZAR, "Sochaczew"],
  address: { "@type": "PostalAddress", streetAddress: FIRMA.adres, postalCode: "09-200", addressLocality: "Sierpc", addressCountry: "PL" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <a className="skip" href="#tresc">Przejdź do treści</a>
        <Header />
        <main id="tresc" tabIndex={-1}>{children}</main>
        <Footer />
        <Zgoda />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
