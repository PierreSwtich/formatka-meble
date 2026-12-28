import type { MetadataRoute } from "next";
import { FIRMA } from "@/content/firma";
import { USLUGI } from "@/content/oferta";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projektuj/", "/oferta/", ...USLUGI.map((u) => `/oferta/${u.slug}/`), "/portfolio/", "/zasady/", "/faq/", "/kontakt/", "/polityka-prywatnosci/"].map((p) => ({ url: FIRMA.url + p }));
}
