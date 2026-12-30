import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Directmark Studio — Your direct mark online",
  description:
    "Official websites, live availability calendars, and direct ordering tools for resorts, villas, cafes, and growing businesses — verified, fast, and built to own.",
  openGraph: {
    title: "Directmark Studio — Verified, Fast, and Built to Own",
    description:
      "Your direct mark online — official booking calendars, QR menus, and direct ordering tools for resorts, Airbnbs, cafes, and local businesses.",
    type: "website",
    locale: "en_PH",
    siteName: "Directmark Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${ibmMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#0D0E0D] antialiased selection:bg-[#15803D]/15 selection:text-[#0D0E0D]">
        {children}
      </body>
    </html>
  );
}
