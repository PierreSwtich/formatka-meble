import type { Metadata } from "next";
import { Studio } from "@/components/studio/Studio";
import "./studio.css";

export const metadata: Metadata = {
  title: { absolute: "Projekt kuchni i szafy online za darmo | Formatka Meble" },
  description: "Wpisz wymiary ściany, ułóż szafki w 3D, wybierz kolory i wyślij projekt do wyceny w pracowni w Sierpcu. Za darmo i bez zakładania konta.",
  alternates: { canonical: "/projektuj/" },
};
export default function Page() { return <Studio />; }
