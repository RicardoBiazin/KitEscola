import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import nextConfig from "../../next.config";
import { CF_BEACON_DATA, CF_BEACON_SRC, CF_BEACON_TOKEN } from "@/lib/analytics";

describe("Cloudflare Web Analytics", () => {
  it("layout raiz serve o beacon como script comum com defer e o token", () => {
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toMatch(/<script defer src=\{CF_BEACON_SRC\} data-cf-beacon=\{CF_BEACON_DATA\} \/>/);
    expect(CF_BEACON_SRC).toBe("https://static.cloudflareinsights.com/beacon.min.js");
    expect(JSON.parse(CF_BEACON_DATA)).toEqual({ token: CF_BEACON_TOKEN });
    expect(CF_BEACON_TOKEN).toMatch(/^[0-9a-f]{32}$/);
  });

  it("CSP libera só os hosts do beacon e mantém o resto restrito", async () => {
    const regras = await nextConfig.headers!();
    const csp = regras[0].headers.find((h) => h.key === "Content-Security-Policy")!.value;
    const diretiva = (nome: string) => csp.split("; ").find((d) => d.startsWith(`${nome} `))!;
    expect(diretiva("script-src")).toContain("https://static.cloudflareinsights.com");
    expect(diretiva("script-src")).toContain("https://challenges.cloudflare.com");
    expect(diretiva("connect-src")).toBe("connect-src 'self' https://cloudflareinsights.com");
    expect(diretiva("default-src")).toBe("default-src 'self'");
    expect(diretiva("frame-ancestors")).toBe("frame-ancestors 'none'");
    expect(csp).not.toContain("*");
  });
});
