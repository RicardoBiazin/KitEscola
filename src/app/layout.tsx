import type { Metadata } from "next";
import "./globals.css";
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
      </body>
    </html>
  );
}
