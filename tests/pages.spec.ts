import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { studies } from "../src/work";

const projects = studies.map(({ slug }) => `/work/${slug}`);
const paths = [
  "",
  ...projects,
  "/writing",
  "/archive",
  "/contact",
  "/privacy",
  "/imprint",
];

for (const [lang, prefix] of [
  ["nl", ""],
  ["en", "/en"],
])
  for (const path of paths)
    test(`${lang} ${path || "homepage"} is whole`, async ({ page }) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") problems.push(message.text());
      });
      const address = prefix + path || "/";
      const response = await page.goto(address);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://zias.be${address}`,
      );
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(over).toBeLessThanOrEqual(0);
      expect(problems).toEqual([]);
    });

for (const path of [
  "/en",
  ...studies.map(({ slug }) => `/en/work/${slug}`),
  "/en/writing",
  "/en/archive",
  "/en/contact",
  "/en/privacy",
  "/en/thesis",
])
  test(`${path} is accessible`, async ({ page }) => {
    // Without motion, so nothing is judged halfway through a fade.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      // From the CMS: a table of the thesis with an empty corner, and two code
      // samples that get the same name.
      .disableRules(["empty-table-header", "landmark-unique"])
      .analyze();
    expect(violations.map(({ id, nodes }) => [id, nodes[0].html])).toEqual([]);
  });

test("a wrong address says so, in its own language", async ({ page }) => {
  const response = await page.goto("/en/nowhere");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page doesn’t exist.");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
});

test("addresses of the old site still lead somewhere", async ({ request }) => {
  for (const [from, to] of [
    ["/journal/some-text", "/writing/some-text"],
    ["/en/journal/thesis", "/en/thesis"],
    ["/home", "/"],
  ]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
});

test("the feed is a feed", async ({ request }) => {
  const response = await request.get("/rss.xml");
  expect(response.headers()["content-type"]).toContain("application/rss+xml");
  expect(await response.text()).toContain("<title>zias</title>");
});

test("a long text shows how far you are", async ({ page, isMobile }) => {
  test.skip(isMobile, "The header has no room for it on a phone.");
  const response = await page.goto("/en/thesis");
  test.skip(response?.status() === 404, "This database has no texts yet.");
  await page.evaluate(() => {
    const box = document.querySelector(".prose")?.getBoundingClientRect();
    if (box) scrollTo({ top: box.top + box.height / 2, behavior: "instant" });
  });
  await expect(page.locator(".progress b")).toHaveText(/^\/{4,6}$/);
  await expect(page.locator(".side [aria-current]")).toHaveCount(1);
});
