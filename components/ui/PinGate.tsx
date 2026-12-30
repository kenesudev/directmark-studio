"use client";

import React, { useState } from "react";
import { Delete, KeyRound, Lock, ShieldCheck } from "lucide-react";

interface PinGateProps {
  title: string;
  subtitle: string;
  expectedPin: string;
  role?: "staff" | "owner";
  onUnlock: (role: "staff" | "owner") => void;
}

export function PinGate({
  title,
  subtitle,
  expectedPin,
  role = "staff",
  onUnlock,
}: PinGateProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submitPin = async (candidate: string) => {
    if (!candidate || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: candidate, role }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        role?: "staff" | "owner";
        error?: string;
      };
      if (res.ok && data.ok) {
        onUnlock(data.role ?? role);
      } else {
        setError(data.error || `Invalid PIN. Try demo PIN ${expectedPin}.`);
        setPin("");
      }
    } catch {
      // Fallback for purely static preview environments
      if (candidate === expectedPin) {
        onUnlock(role);
      } else {
        setError(`Invalid PIN. Try demo PIN ${expectedPin}.`);
        setPin("");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDigit = (digit: string) => {
    if (pin.length >= 4 || loading) return;
    const next = pin + digit;
    setPin(next);
    setError("");
    if (next.length === 4) {
      window.setTimeout(() => void submitPin(next), 120);
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError("");
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-44px)] max-w-md flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-[#E5E5E3] bg-[#F9F9F8] p-6 sm:p-8">
        <div className="mb-5 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E5E3] bg-white">
            <Lock className="h-5 w-5 text-[#15803D]" />
          </div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[#0D0E0D]">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
            {subtitle}
          </p>

          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setPin(expectedPin);
              setError("");
              window.setTimeout(() => void submitPin(expectedPin), 140);
            }}
            className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#15803D]/30 bg-[#F0FDF4] px-3.5 py-1.5 text-xs font-semibold text-[#15803D] transition-colors hover:bg-[#DCFCE7]"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span className="font-mono">Demo PIN: {expectedPin} (Tap to fill)</span>
          </button>
        </div>

        <div className="my-5 flex items-center justify-center gap-3">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-lg font-bold transition-colors ${
                pin[idx]
                  ? "border-[#0D0E0D] bg-white text-[#0D0E0D]"
                  : "border-[#E5E5E3] bg-white text-[#A3A3A3]"
              }`}
            >
              {pin[idx] ? "•" : ""}
            </div>
          ))}
        </div>

        {error ? (
          <p className="mb-4 text-center text-xs font-semibold text-[#B91C1C]">
            {error}
          </p>
        ) : (
          <p className="mb-4 text-center text-xs text-[#525252]">
            Rate-limited server-verified PIN (max 5 attempts / 15 min).
          </p>
        )}

        <div className="grid grid-cols-3 gap-2.5">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
            <button
              key={digit}
              type="button"
              disabled={loading}
              onClick={() => handleDigit(digit)}
              className="flex h-12 items-center justify-center rounded-xl border border-[#E5E5E3] bg-white font-mono text-base font-semibold text-[#0D0E0D] transition-colors hover:border-[#0D0E0D] active:bg-[#F9F9F8]"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            disabled={loading}
            onClick={() => setPin("")}
            className="flex h-12 items-center justify-center rounded-xl border border-[#E5E5E3] bg-white text-xs font-semibold text-[#525252] hover:border-[#0D0E0D]"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleDigit("0")}
            className="flex h-12 items-center justify-center rounded-xl border border-[#E5E5E3] bg-white font-mono text-base font-semibold text-[#0D0E0D] hover:border-[#0D0E0D] active:bg-[#F9F9F8]"
          >
            0
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleDelete}
            className="flex h-12 items-center justify-center rounded-xl border border-[#E5E5E3] bg-white text-[#525252] hover:border-[#0D0E0D]"
            aria-label="Delete last digit"
          >
            <Delete className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void submitPin(pin)}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15803D] text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>{loading ? "Verifying..." : "Unlock Owner Controls"}</span>
        </button>
      </div>
    </div>
  );
}
