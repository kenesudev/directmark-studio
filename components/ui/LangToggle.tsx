"use client";

import React from "react";

export type DemoLang = "en" | "tl";

interface LangToggleProps {
  value: DemoLang;
  onChange: (lang: DemoLang) => void;
  className?: string;
}

export function LangToggle({ value, onChange, className = "" }: LangToggleProps) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#E5E5E3] bg-[#F9F9F8] p-0.5 ${className}`}
      role="group"
      aria-label="Language toggle"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`h-8 rounded-full px-3 font-mono text-[11px] font-semibold transition-colors ${
          value === "en"
            ? "bg-[#0D0E0D] text-white"
            : "text-[#525252] hover:text-[#0D0E0D]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("tl")}
        className={`h-8 rounded-full px-3 font-mono text-[11px] font-semibold transition-colors ${
          value === "tl"
            ? "bg-[#0D0E0D] text-white"
            : "text-[#525252] hover:text-[#0D0E0D]"
        }`}
      >
        Taglish
      </button>
    </div>
  );
}
