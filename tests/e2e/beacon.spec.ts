import { expect, test } from "@playwright/test";

test("home serve o beacon do Cloudflare Web Analytics e a CSP não o bloqueia", async ({ page }) => {
  const violacoes: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) violacoes.push(m.text());
  });

  const resp = await page.goto("/");
  const csp = resp!.headers()["content-security-policy"];
  expect(csp).toContain("script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com");
  expect(csp).toContain("connect-src 'self' https://cloudflareinsights.com");

  const html = await resp!.text();
  expect(html).toContain('src="https://static.cloudflareinsights.com/beacon.min.js"');
  expect(html).toMatch(/data-cf-beacon="\{&quot;token&quot;:&quot;[0-9a-f]{32}&quot;\}"/);

  await page.waitForLoadState("networkidle");
  expect(violacoes).toEqual([]);
});
