import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest";
import "./site.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FIRMA } from "@/content/firma";
import { OBSZAR } from "@/content/zasady";

export const metadata: Metadata = {
  metadataBase: new URL(FIRMA.url),
  title: { default: "Meble na wymiar Sierpc, Płock i okolice | Formatka Meble", template: "%s | Formatka Meble" },
  description: "Kuchnie, szafy, łazienki i meble na zamówienie z Sierpca. Zaprojektuj swoje wnętrze w przeglądarce i wyślij projekt do wyceny.",
  openGraph: { type: "website", locale: "pl_PL", siteName: "Formatka Meble", images: ["/img/kuchnia-drewno.webp"] },
};
export const viewport: Viewport = { themeColor: "#9cc0bd" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "FurnitureStore", name: FIRMA.nazwa, url: FIRMA.url, email: FIRMA.email,
  telephone: "+48663448666", image: `${FIRMA.url}/img/kuchnia-drewno.webp`, sameAs: [FIRMA.facebook],
  vatID: FIRMA.nip.replaceAll("-", ""), areaServed: OBSZAR,
  address: { "@type": "PostalAddress", streetAddress: FIRMA.adres, postalCode: "09-200", addressLocality: "Sierpc", addressCountry: "PL" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <a className="skip" href="#tresc">Przejdź do treści</a>
        <Header />
        <main id="tresc">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
