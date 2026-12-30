import type { Metadata } from "next";
import { ResortAdminApp } from "@/components/resort/ResortAdminApp";

export const metadata: Metadata = {
  title: "Resort Owner Admin — Casa Verde Private Villa Demo",
  description:
    "Mobile-first PIN-protected owner calendar for blocking Day Tour, Night Swim, 22-Hr Overnight & Cottage slots.",
};

export default function ResortAdminPage() {
  return <ResortAdminApp />;
}
