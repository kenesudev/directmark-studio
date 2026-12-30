"use client";

import React, { useEffect } from "react";
import { CheckCircle2, Info, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  tone?: "emerald" | "carbon" | "neutral";
  onClose: () => void;
}

export function Toast({ message, tone = "emerald", onClose }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const badgeStyles =
    tone === "emerald"
      ? "border-[#15803D]/30 bg-white text-[#0D0E0D]"
      : "border-[#E5E5E3] bg-white text-[#0D0E0D]";

  const iconColor = tone === "emerald" ? "text-[#15803D]" : "text-[#0D0E0D]";

  return (
    <div
      className="fixed left-1/2 top-14 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-md ${badgeStyles}`}
      >
        {tone === "neutral" ? (
          <Info className={`h-4 w-4 shrink-0 ${iconColor}`} />
        ) : (
          <CheckCircle2 className={`h-4 w-4 shrink-0 ${iconColor}`} />
        )}
        <p className="flex-1 text-sm font-medium leading-snug">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#525252] hover:bg-[#F9F9F8] hover:text-[#0D0E0D]"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
