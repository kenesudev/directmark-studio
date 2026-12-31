import { ImageResponse } from "next/og";

export const runtime = "edge";

function clipText(raw: string | null, fallback: string, maxLen: number): string {
  const value = (raw ?? "").trim();
  if (!value) return fallback;
  return value.length > maxLen ? `${value.slice(0, maxLen - 1).trim()}…` : value;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clipText(searchParams.get("title"), "Directmark Studio", 72);
  const subtitle = clipText(
    searchParams.get("subtitle"),
    "Your direct mark online — verified, fast, and built to own.",
    130
  );
  const badge = clipText(searchParams.get("badge"), "VERIFIED OFFICIAL", 34);
  const isDark = searchParams.get("theme") === "dark";

  const bg = isDark ? "#0D0E0D" : "#FFFFFF";
  const border = isDark ? "#262626" : "#E5E5E3";
  const ink = isDark ? "#FFFFFF" : "#0D0E0D";
  const muted = isDark ? "#A3A3A3" : "#525252";
  const badgeBg = isDark ? "rgba(21, 128, 61, 0.18)" : "#F0FDF4";
  const badgeBorder = isDark ? "rgba(74, 222, 128, 0.35)" : "rgba(21, 128, 61, 0.25)";
  const badgeInk = isDark ? "#4ADE80" : "#15803D";
  const footerBg = isDark ? "#141514" : "#F9F9F8";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: bg,
          padding: "52px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle inset hairline frame */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            right: "24px",
            bottom: "24px",
            border: `1px solid ${border}`,
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Header Row: Logo + Verified Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg width="56" height="42" viewBox="0 0 60 48" fill="none">
              <polygon
                points="3,9 8,4 25,21 25,27 8,44 3,39 18,24"
                fill={ink}
              />
              <polygon
                points="20,9 25,4 42,21 42,27 25,44 20,39 35,24"
                fill={ink}
              />
              <rect x="48" y="19.5" width="9" height="9" fill="#15803D" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: ink,
                  letterSpacing: "-0.03em",
                }}
              >
                Directmark
              </span>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 300,
                  color: ink,
                  letterSpacing: "-0.02em",
                }}
              >
                Studio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: badgeBg,
              border: `1px solid ${badgeBorder}`,
              color: badgeInk,
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: badgeInk,
                display: "flex",
              }}
            />
            <span>{badge}</span>
          </div>
        </div>

        {/* Center Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: title.length > 42 ? "54px" : "66px",
              fontWeight: 800,
              color: ink,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "26px",
              fontWeight: 400,
              color: muted,
              lineHeight: 1.4,
              maxWidth: "820px",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 26px",
            borderRadius: "14px",
            backgroundColor: footerBg,
            border: `1px solid ${border}`,
            zIndex: 2,
            marginRight: "84px",
          }}
        >
          <span style={{ fontSize: "18px", fontWeight: 600, color: ink }}>
            Lipa City, Batangas · Built to Own · ₱0/mo Mandatory Fees
          </span>
          <span style={{ fontSize: "16px", fontWeight: 500, color: badgeInk }}>
            @directmarkstudio
          </span>
        </div>

        {/* Stepped 2-block Emerald Corner Pixel Motif */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          style={{
            position: "absolute",
            bottom: "24px",
            right: "24px",
          }}
        >
          <rect x="0" y="0" width="32" height="32" fill="#166534" />
          <rect x="32" y="32" width="64" height="64" fill="#15803D" />
        </svg>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
