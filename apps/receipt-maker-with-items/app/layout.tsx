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
        <footer className="foot">Runs in your browser. Nothing you type is stored on a server.</footer>
      </body>
    </html>
  );
}
