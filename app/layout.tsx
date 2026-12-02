import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./sv21-theme.css";

export const metadata: Metadata = {
  title: {
    default: "SV21 — Sear Vantha | Designer, Developer & AI Explorer",
    template: "%s | SV21",
  },
  description:
    "Portfolio of Sear Vantha — a Cambodian designer and IT student exploring graphic design, software development, and AI-powered creative technology.",
  applicationName: "SV21 Portfolio",
  keywords: [
    "Sear Vantha",
    "SV21",
    "Graphic Designer Cambodia",
    "Software Developer Cambodia",
    "Creative Technologist",
    "Portfolio",
  ],
  authors: [{ name: "Sear Vantha" }],
  creator: "Sear Vantha",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "SV21 — Sear Vantha",
    description:
      "Design, development, and creative technology — the portfolio of Sear Vantha.",
    siteName: "SV21",
  },
  twitter: {
    card: "summary_large_image",
    title: "SV21 — Sear Vantha",
    description:
      "Design, development, and creative technology — the portfolio of Sear Vantha.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
