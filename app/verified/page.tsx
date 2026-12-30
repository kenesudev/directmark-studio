import type { Metadata } from "next";
import { VerifiedDirectoryApp } from "@/components/verified/VerifiedDirectoryApp";

export const metadata: Metadata = {
  title: "Verified Directory — Directmark Studio",
  description:
    "Look up authentic, commission-free direct websites for resorts, villas, cafes, and local businesses built by Directmark Studio.",
};

export default function VerifiedDirectoryPage() {
  return <VerifiedDirectoryApp />;
}
