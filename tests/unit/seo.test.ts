import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { DESCRICAO, FERRAMENTA_URL, OG_ALT, OG_IMAGEM, RASTREADORES_IA, SITE_PRINCIPAL_URL, SITE_URL, TITULO, jsonLd, metadataSite } from "@/lib/seo";
import { metadata } from "@/app/layout";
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
    expect((r.rules as object[])[0]).toEqual({ userAgent: "*", allow: "/", disallow: "/api/" });
  });

  it("robots libera os rastreadores de IA e bloqueia /api/ para eles também", () => {
    const regras = robots().rules as { userAgent: string; allow: string; disallow: string }[];
    for (const bot of RASTREADORES_IA) {
      expect(regras).toContainEqual({ userAgent: bot, allow: "/", disallow: "/api/" });
    }
  });

  it("llms.txt existe, tem título, resumo e aponta para a home", () => {
    const llms = readFileSync("public/llms.txt", "utf8");
    expect(llms.startsWith("# KitEscola")).toBe(true);
    expect(llms).toMatch(/^> /m);
    expect(llms).toContain(`${SITE_URL}/`);
    expect(llms).not.toMatch(/undefined|null/);
  });

  it("JSON-LD é um WebApplication gratuito em pt-BR", () => {
    const d = jsonLd();
    expect(d["@type"]).toBe("WebApplication");
    expect(d.inLanguage).toBe("pt-BR");
    expect(d.offers.price).toBe("0");
  });

  it("layout raiz usa metadataSite", () => {
    expect(readFileSync("src/app/layout.tsx", "utf8")).toMatch(/export const metadata: Metadata = metadataSite\(\);/);
  });

  it("metadata tem og:image e twitter:image absolutos (1200x630) e cartão grande", () => {
    expect(OG_IMAGEM).toBe("https://kitescola.biazin.com.br/og.png");
    const metadata = metadataSite();
    const og = metadata.openGraph!.images as { url: string; width: number; height: number; alt: string }[];
    expect(og[0]).toMatchObject({ url: OG_IMAGEM, width: 1200, height: 630, alt: OG_ALT });
    const tw = metadata.twitter as { card: string; images: { url: string; alt: string }[] };
    expect(tw.card).toBe("summary_large_image");
    expect(tw.images[0]).toMatchObject({ url: OG_IMAGEM, alt: OG_ALT });
  });

  it("public/og.png é um PNG 1200x630 com menos de 300 KB", () => {
    const png = readFileSync("public/og.png");
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
    expect(png.length).toBeLessThan(300 * 1024);
  });

  it("links do site principal apontam para biazin.com.br", () => {
    expect(SITE_PRINCIPAL_URL).toBe("https://biazin.com.br/");
    expect(FERRAMENTA_URL).toBe("https://biazin.com.br/ferramentas/kitescola/");
  });
});
