import type { MetadataRoute } from "next";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
import { PORADNIKI } from "@/content/poradnik";
import { STRONY_MIAST } from "@/content/strony-miast";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/wycena/", "/projektuj/", "/oferta/", ...USLUGI.map((u) => `/oferta/${u.slug}/`), ...STRONY_MIAST.filter((m) => m.indeksuj).map((m) => `/${m.slug}/`), "/obszar-dzialania/", "/umow-pomiar/", "/dla-projektantow/", "/portfolio/", "/zasady/", "/faq/", "/kontakt/", "/poradnik/", "/polityka-prywatnosci/"].map((p) => ({ url: FIRMA.url + p })),
    ...PORADNIKI.map((p) => ({ url: `${FIRMA.url}/poradnik/${p.slug}/`, lastModified: p.data })),
  ];
}
