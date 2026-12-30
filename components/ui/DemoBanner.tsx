import React from "react";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Store } from "lucide-react";

interface DemoBannerProps {
  demoName: string;
  customerHref: string;
  adminHref: string;
  isAdmin?: boolean;
}

export function DemoBanner({
  demoName,
  customerHref,
  adminHref,
  isAdmin = false,
}: DemoBannerProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-[#E5E5E3] bg-[#F9F9F8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#525252] transition-colors hover:text-[#0D0E0D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Directmark Studio</span>
        </Link>

        <div className="hidden items-center gap-2 text-xs text-[#525252] sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
          <span className="font-semibold text-[#0D0E0D]">Concept Showcase:</span>
          <span>{demoName}</span>
        </div>

        <Link
          href={isAdmin ? customerHref : adminHref}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#E5E5E3] bg-white px-3 py-1 text-xs font-semibold text-[#0D0E0D] transition-colors hover:border-[#0D0E0D]"
        >
          {isAdmin ? (
            <>
              <Store className="h-3.5 w-3.5 text-[#15803D]" />
              <span>Customer View</span>
            </>
          ) : (
            <>
              <LayoutDashboard className="h-3.5 w-3.5 text-[#15803D]" />
              <span>Owner Controls</span>
            </>
          )}
        </Link>
      </div>
    </div>
  );
}
