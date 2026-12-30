import React from "react";

interface CornerPixelMotifProps {
  size?: "sm" | "md";
  className?: string;
}

/**
 * Subtle 2-block stepped emerald corner pixel motif from the Directmark Brand Sheet.
 * Positioned in the bottom-right corner of dark/featured containers only.
 */
export function CornerPixelMotif({
  size = "md",
  className = "",
}: CornerPixelMotifProps) {
  const big = size === "sm" ? 28 : 44;
  const small = size === "sm" ? 16 : 24;
  const total = big + small;

  return (
    <svg
      width={total}
      height={total}
      viewBox={`0 0 ${total} ${total}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect x={0} y={0} width={small} height={small} fill="#166534" />
      <rect x={small} y={small} width={big} height={big} fill="#15803D" />
    </svg>
  );
}
