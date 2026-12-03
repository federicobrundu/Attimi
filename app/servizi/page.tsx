import type { Metadata } from "next";
import ServicesPage from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "Servizi — ATTIMI Wedding Experience",
  description: "Musica & DJ Set, Sito e digitale, Fotografia & Video. Tutto sotto un'unica regia.",
};

export default function Servizi() {
  return <ServicesPage />;
}
