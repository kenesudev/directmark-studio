import type { Metadata } from "next";
import { ResortDemoApp } from "@/components/resort/ResortDemoApp";

export const metadata: Metadata = {
  title: "Casa Verde Private Pool & Villa — Verified Direct Booking Demo",
  description:
    "Official Verified Booking Hub with Day Tour, Night Swim, 22-Hr Overnight & Cottage calendar plus zero-commission digital guest guidebook.",
};

export default function ResortDemoPage() {
  return <ResortDemoApp />;
}
