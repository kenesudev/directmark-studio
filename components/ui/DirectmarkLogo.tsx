import React from "react";

interface DirectmarkLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  className?: string;
}

export function DirectmarkLogo({
  variant = "light",
  size = "md",
  iconOnly = false,
  className = "",
}: DirectmarkLogoProps) {
  const chevronColor = variant === "dark" ? "#FFFFFF" : "#0D0E0D";
  const textColor = variant === "dark" ? "text-white" : "text-[#0D0E0D]";

  const dimensions =
    size === "sm"
      ? { svgW: 34, svgH: 26, title: "text-[14px]", sub: "text-[13px]", gap: "gap-2" }
      : size === "lg"
        ? { svgW: 52, svgH: 39, title: "text-[22px]", sub: "text-[20px]", gap: "gap-3" }
        : { svgW: 40, svgH: 30, title: "text-[16px]", sub: "text-[15px]", gap: "gap-2.5" };

  return (
    <span className={`inline-flex items-center ${dimensions.gap} ${className}`}>
      <svg
        width={dimensions.svgW}
        height={dimensions.svgH}
        viewBox="0 0 60 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left geometric chevron with crisp flat vertical tip */}
        <polygon
          points="3,9 8,4 25,21 25,27 8,44 3,39 18,24"
          fill={chevronColor}
        />
        {/* Right geometric chevron with crisp flat vertical tip */}
        <polygon
          points="20,9 25,4 42,21 42,27 25,44 20,39 35,24"
          fill={chevronColor}
        />
        {/* Signature emerald pixel centered at tip of second chevron */}
        <rect x="48" y="19.5" width="9" height="9" fill="#15803D" />
      </svg>

      {!iconOnly && (
        <span className={`flex flex-col leading-none ${textColor}`}>
          <span
            className={`font-display font-bold leading-[1.0] tracking-[-0.03em] ${dimensions.title}`}
          >
            Directmark
          </span>
          <span
            className={`font-sans font-light leading-[1.05] tracking-[-0.02em] ${dimensions.sub}`}
          >
            Studio
          </span>
        </span>
      )}
    </span>
  );
}
