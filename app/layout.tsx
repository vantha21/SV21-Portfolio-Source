import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SV21 — Sear Vantha | Design & Technology",
  description: "Sear Vantha — Developer, graphic designer, and creative technologist.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
