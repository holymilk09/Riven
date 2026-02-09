import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Riven — Freight Market Intelligence",
  description:
    "Real-time freight market intelligence. Live vessel tracking, freight rate analytics, AI-powered signals, and directional forecasts.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}
