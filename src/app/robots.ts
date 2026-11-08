import type { MetadataRoute } from "next";
import { RASTREADORES_IA, SITE_URL } from "@/lib/seo";

// Gerado no build como /robots.txt. As rotas /api/* não interessam aos buscadores nem aos agentes de IA.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...RASTREADORES_IA.map((bot) => ({ userAgent: bot, allow: "/", disallow: "/api/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
