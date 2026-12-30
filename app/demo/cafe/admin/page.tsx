import type { Metadata } from "next";
import { CafeAdminApp } from "@/components/cafe/CafeAdminApp";

export const metadata: Metadata = {
  title: "Cafe Owner Admin — Kape Lipa Roastery Demo",
  description:
    "Mobile-first PIN-protected owner dashboard for toggling menu stock and updating prices live.",
};

export default function CafeAdminPage() {
  return <CafeAdminApp />;
}
