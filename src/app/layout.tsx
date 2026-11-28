import type { Metadata } from "next";
import "./globals.css";
import { CF_BEACON_DATA, CF_BEACON_SRC } from "@/lib/analytics";
import { DESCRICAO, SITE_URL, TITULO, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "KitEscola",
    title: TITULO,
    description: DESCRICAO,
  },
  twitter: { card: "summary", title: TITULO, description: DESCRICAO },
  robots: { index: true, follow: true },
};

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
