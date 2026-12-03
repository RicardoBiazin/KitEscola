import { expect, test } from "@playwright/test";

test("home declara og:image e twitter:image absolutos", async ({ page }) => {
  await page.goto("/");
  const meta = (attr: string, nome: string) => page.locator(`meta[${attr}="${nome}"]`).getAttribute("content");
  expect(await meta("property", "og:image")).toBe("https://kitescola.biazin.com.br/og.png");
  expect(await meta("property", "og:image:width")).toBe("1200");
  expect(await meta("property", "og:image:height")).toBe("630");
  expect(await meta("property", "og:image:alt")).toContain("KitEscola");
  expect(await meta("name", "twitter:card")).toBe("summary_large_image");
  expect(await meta("name", "twitter:image")).toBe("https://kitescola.biazin.com.br/og.png");
});

test("/og.png responde 200 image/png sem Turnstile e a CSP deixa a imagem carregar", async ({ request }) => {
  const r = await request.get("/og.png", { headers: { "User-Agent": "facebookexternalhit/1.1" } });
  expect(r.status()).toBe(200);
  expect(r.headers()["content-type"]).toBe("image/png");
  expect((await r.body()).length).toBeGreaterThan(1000);
});

test("rodapé tem os links para o site principal e para a página da ferramenta", async ({ page }) => {
  await page.goto("/");
  const rodape = page.locator("footer");
  const principal = rodape.getByRole("link", { name: "Mais ferramentas gratuitas" });
  await expect(principal).toBeVisible();
  await expect(principal).toHaveAttribute("href", "https://biazin.com.br/");
  await expect(rodape.getByRole("link", { name: "KitEscola em biazin.com.br" })).toHaveAttribute(
    "href",
    "https://biazin.com.br/ferramentas/kitescola/",
  );
  // o beacon continua na página
  await expect(page.locator("script[data-cf-beacon]")).toHaveCount(1);
});
