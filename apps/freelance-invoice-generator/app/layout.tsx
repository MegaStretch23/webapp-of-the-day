import type { Metadata } from "next";
import type { ReactNode } from "react";
import { N } from "@/lib/niche";
import "./globals.css";

export const metadata: Metadata = {
  title: N.title,
  description: N.description,
  alternates: { canonical: `${N.siteUrl}/` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <a href="/" className="brand">{N.title}</a>
          <nav>
            <a href="/guide">How it works</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="foot">Runs in your browser. Nothing you type is stored on a server. Page visits are counted without cookies.</footer>
        {/* Vercel Web Analytics: cookieless visit counts, so the 7-day traffic read has a number. Serves only when analytics is on for the project. */}
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
