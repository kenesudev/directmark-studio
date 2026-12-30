import type { Metadata } from "next";
import { CafeDemoApp } from "@/components/cafe/CafeDemoApp";

export const metadata: Metadata = {
  title: "Kape Lipa Roastery — Live QR Menu & Direct Order Demo",
  description:
    "Interactive specialty cafe QR menu with customizer sheet, digital loyalty stamp card, and Messenger-native order slip built by Directmark Studio.",
};

export default function CafeDemoPage() {
  return <CafeDemoApp />;
}
