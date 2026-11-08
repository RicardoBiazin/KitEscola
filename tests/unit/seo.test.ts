import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { DESCRICAO, RASTREADORES_IA, SITE_URL, TITULO, jsonLd } from "@/lib/seo";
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
});
