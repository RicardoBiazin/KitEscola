import { describe, expect, it } from "vitest";
import { DESCRICAO, SITE_URL, TITULO, jsonLd } from "@/lib/seo";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("SEO", () => {
  it("title com até 60 caracteres e o termo de busca primeiro", () => {
    expect(TITULO.length).toBeLessThanOrEqual(60);
    expect(TITULO.startsWith("Comparar preço de material escolar")).toBe(true);
  });

  it("description entre 140 e 160 caracteres", () => {
    expect(DESCRICAO.length).toBeGreaterThanOrEqual(140);
    expect(DESCRICAO.length).toBeLessThanOrEqual(160);
  });

  it("sitemap lista a home com URL absoluta e nenhuma rota de API", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${SITE_URL}/`);
    expect(urls.every((u) => u.startsWith(SITE_URL) && !u.includes("/api/"))).toBe(true);
  });

  it("robots aponta para o sitemap e bloqueia /api/", () => {
    const r = robots();
    expect(r.sitemap).toBe("https://kitescola.biazin.com.br/sitemap.xml");
    expect(r.rules).toMatchObject({ userAgent: "*", allow: "/", disallow: "/api/" });
  });

  it("JSON-LD é um WebApplication gratuito em pt-BR", () => {
    const d = jsonLd();
    expect(d["@type"]).toBe("WebApplication");
    expect(d.inLanguage).toBe("pt-BR");
    expect(d.offers.price).toBe("0");
  });
});
