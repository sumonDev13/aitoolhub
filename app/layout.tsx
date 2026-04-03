import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIToolsHub — Best AI Tools, Ranked & Curated",
  description: "Discover the best free and paid AI tools for students, developers, writers, and designers.",
  keywords: "AI tools, free AI, ChatGPT alternatives, best AI for students, AI for developers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}