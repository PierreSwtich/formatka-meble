import type { Metadata } from "next";
import { Studio } from "@/components/studio/Studio";
import "./studio.css";

export const metadata: Metadata = {
  title: "Zaprojektuj swoje wnętrze",
  description: "Wpisz wymiary ściany, ułóż szafki w 3D, wybierz kolory i wyślij projekt do wyceny. Możesz też wysłać gotowy projekt do poprawy. Bez konta.",
  alternates: { canonical: "/projektuj/" },
};
export default function Page() { return <Studio />; }
