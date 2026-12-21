import { test, expect } from "@playwright/test";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const axeSource = require.resolve("axe-core/axe.min.js");
const prefix = "/vertice-arquitetura-demo/";
const routes = [
  "", "sobre/", "servicos/", "projetos/", "caderno/", "contato/", "mensagem/", "privacidade/",
  "projetos/casa-entre-olivas/", "projetos/apartamento-linha/", "projetos/cafe-patio/",
  "projetos/casa-patio/", "projetos/casa-reencontro/", "projetos/refugio-cerrado/",
  "servicos/arquitetura-residencial/", "servicos/design-de-interiores/", "servicos/reformas-revitalizacao/",
  "servicos/arquitetura-comercial/", "servicos/consultoria-arquitetonica/", "servicos/projetos-personalizados/",
  "luz-natural-interiores/", "materiais-tempo-contexto/", "primeira-conversa-projeto/",
  "categoria-projeto/residencial/", "categoria-projeto/interiores/", "categoria-projeto/reabilitacao/", "categoria-projeto/comercial/", "category/uncategorized/"
];

test("all exported public routes load and identify the static WordPress demo", async ({ request }) => {
  for (const route of routes) {
    const response = await request.get(`${prefix}${route}`);
    expect(response.status(), `route ${route}`).toBe(200);
    const body = await response.text();
    expect(body).toContain("Demonstração estática de um projeto originalmente desenvolvido em WordPress");
    expect(body).not.toMatch(/vrtice-arquitetura\.local/i);
    expect(body).not.toMatch(/(?:href|src|action)=["'][^"']*(?:wp-admin\/|wp-login\.php|wp-json|admin-post\.php|wp-config\.php|xmlrpc\.php)/i);
  }
});

test("project archive and galleries retain all six fictional projects", async ({ page }) => {
  await page.goto("projetos/");
  await expect(page.locator(".vertice-project-grid--archive .wp-block-post")).toHaveCount(6);
  for (const slug of ["casa-entre-olivas", "apartamento-linha", "cafe-patio", "casa-patio", "casa-reencontro", "refugio-cerrado"]) {
    await expect(page.locator(`a[href$="/projetos/${slug}/"]`).first()).toBeVisible();
  }
  await page.goto("projetos/casa-entre-olivas/");
  const images = page.locator(".wp-block-gallery img");
  await expect(images).toHaveCount(2);
  for (const image of await images.all()) {
    await expect(image).toHaveJSProperty("complete", true);
    expect(await image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
  }
});

test("project filters show matching content and restore all six projects", async ({ page }) => {
  await page.goto("projetos/");
  const cards = page.locator(".vertice-project-grid--archive .wp-block-post");
  await page.locator('[data-project-filter="residencial"]').click();
  const visible = cards.filter({ visible: true });
  await expect(visible).toHaveCount(3);
  await expect(page.locator("[data-filter-status]")).toContainText("3 projetos exibidos");
  await page.locator('[data-project-filter="all"]').click();
  await expect(cards.filter({ visible: true })).toHaveCount(6);
});

test("mobile menu opens and closes with accessible controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const open = page.getByRole("button", { name: "Abrir menu" });
  await open.click();
  await expect(page.locator("#modal-1-content").getByRole("link", { name: "Projetos" })).toBeVisible();
  await page.getByRole("button", { name: "Fechar menu" }).click();
  await expect(open).toBeVisible();
});

test("form interactions do not send requests or store field values", async ({ page }) => {
  const nonGet = [];
  page.on("request", request => { if (!['GET', 'HEAD'].includes(request.method())) nonGet.push(request.method()); });
  await page.goto("contato/");
  const form = page.locator("form.vertice-form");
  await form.locator('[name="vertice_name"]').fill("Pessoa Fictícia");
  await form.locator('[name="vertice_email"]').fill("demo@example.invalid");
  await form.locator('[name="vertice_message"]').fill("Texto fictício de teste.");
  const before = page.url();
  await form.getByRole("button").click();
  await expect(form.locator(".vertice-form__notice")).toContainText("não transmitiu nem armazenou");
  expect(page.url()).toBe(before);
  expect(nonGet).toEqual([]);
  const stored = await page.evaluate(() => JSON.stringify({ local: { ...localStorage }, session: { ...sessionStorage } }));
  expect(stored).not.toContain("Pessoa Fictícia");
  expect(stored).not.toContain("demo@example.invalid");
  expect(stored).not.toContain("Texto fictício de teste.");
});

test("contact forms have compact spacing, usable widths, and correctly sized controls", async ({ page }, testInfo) => {
  const viewportWidth = testInfo.project.name === "mobile-chromium" ? 390 : 1440;
  await page.setViewportSize({ width: viewportWidth, height: viewportWidth < 600 ? 844 : 1000 });
  for (const route of ["contato/", "mensagem/"]) {
    await page.goto(route);
    const result = await page.locator("form.vertice-form").evaluate(form => {
      const rect = element => {
        const box = element.getBoundingClientRect();
        return { x: box.x, y: box.y, right: box.right, width: box.width, height: box.height };
      };
      const firstLabel = form.querySelector("label");
      return {
        form: rect(form),
        firstLabel: rect(firstLabel),
        controls: [...form.querySelectorAll("input:not([type=hidden]), select")].map(rect),
        textarea: rect(form.querySelector("textarea")),
        noticeHidden: getComputedStyle(form.querySelector(".vertice-form__notice")).display === "none",
        parentWidth: form.parentElement.getBoundingClientRect().width
      };
    });
    expect(result.noticeHidden, `${route} has no reserved blank notice space`).toBeTruthy();
    expect(result.firstLabel.y - result.form.y, `${route} has no large blank space before the first field`).toBeLessThan(60);
    expect(result.form.width, `${route} form uses the available column width`).toBeGreaterThan(result.parentWidth * 0.9);
    expect(result.form.width).toBeLessThanOrEqual(result.parentWidth + 1);
    for (const control of result.controls) {
      expect(control.height, `${route} single-line field height`).toBeGreaterThanOrEqual(44);
      expect(control.height, `${route} single-line field height`).toBeLessThanOrEqual(52);
      expect(control.right, `${route} field fits inside the form`).toBeLessThanOrEqual(result.form.right - 1);
    }
    expect(result.textarea.height, `${route} message field remains taller`).toBeGreaterThanOrEqual(120);
    const pageName = route === "contato/" ? "contact" : "message";
    const device = viewportWidth === 390 ? "mobile" : "desktop";
    await page.screenshot({ path: path.resolve("artifacts/captures", `${pageName}-${viewportWidth}-${device}.png`), fullPage: true });
  }
});

test("desktop and mobile layouts have no horizontal overflow and save captures", async ({ page }, testInfo) => {
  const captureDir = path.resolve("artifacts/captures");
  await mkdir(captureDir, { recursive: true });
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.goto("./");
    const metrics = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
    expect(metrics.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(metrics.viewport + 1);
    if (width === 390 || width === 1440) await page.screenshot({ path: path.join(captureDir, `vertice-${width}-${testInfo.project.name}.png`), fullPage: true });
  }
});

test("axe-core reports no WCAG A/AA violations on main pages", async ({ page }) => {
  for (const route of ["./", "contato/", "projetos/", "projetos/casa-entre-olivas/", "caderno/"]) {
    await page.goto(route);
    await page.addScriptTag({ path: axeSource });
    const results = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }));
    expect(results.violations.map(item => `${item.id}: ${item.help} (${item.nodes.length})`), `axe violations at ${route}`).toEqual([]);
  }
});

test("page loads have no JavaScript or console errors", async ({ page }) => {
  const errors = [];
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  for (const route of ["./", "projetos/", "projetos/casa-entre-olivas/", "contato/", "caderno/"]) await page.goto(route);
  expect(errors).toEqual([]);
});
