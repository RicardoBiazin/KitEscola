import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Gerado no build como /robots.txt. As rotas /api/* não interessam aos buscadores.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
