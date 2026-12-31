import type { Metadata } from "next";
import { CourtAdminApp } from "@/components/court/CourtAdminApp";

export const metadata: Metadata = {
  title: "Court Owner Admin — Lipa Rally Court Club Demo",
  description:
    "Mobile-first PIN-protected owner schedule for hourly court slots, Open-Play caps, and equipment stock.",
};

export default function CourtAdminPage() {
  return <CourtAdminApp />;
}
