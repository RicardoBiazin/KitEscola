import type { Metadata } from "next";
import "./globals.css";
import { CF_BEACON_DATA, CF_BEACON_SRC } from "@/lib/analytics";
import { jsonLd, metadataSite } from "@/lib/seo";

export const metadata: Metadata = metadataSite();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <script
          type="application/ld+json"
          // JSON-LD é dado, não código; o "<" vira < para não fechar a tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Cloudflare Web Analytics: script comum no HTML (e não next/script) para estar no HTML servido. */}
        <script defer src={CF_BEACON_SRC} data-cf-beacon={CF_BEACON_DATA} />
      </body>
    </html>
  );
}
