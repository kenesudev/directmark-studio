import type { Metadata } from "next";
import { DonkitoAdminApp } from "@/components/preview/donkito/DonkitoAdminApp";

export const metadata: Metadata = {
  title: "Owner Admin — Donkito Resort Preview",
  description: "PIN-protected owner calendar and quick rate editor preview.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DonkitoAdminPage() {
  return <DonkitoAdminApp />;
}
