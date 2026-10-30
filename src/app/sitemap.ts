import type { MetadataRoute } from "next";
import { PAGINAS_PUBLICAS, SITE_URL } from "@/lib/seo";

// Gerado no build como /sitemap.xml (arquivo estático, não passa pela página do app).
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS_PUBLICAS.map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.5,
  }));
}
