import { expect, type Page, test } from "@playwright/test";
import { studies } from "../src/work";

/** The colour of lit text, as a plain colour or at the end of an animation. */
const INK = /^rgb\(245, 245, 245\)$|^oklab\(0\.97/;
const scroll = (page: Page, top: number) =>
  page.evaluate((top) => scrollTo({ top, behavior: "instant" }), top);

test("switching language keeps what the reader filled in", async ({ page }) => {
  await page.goto("/en/work/smog");
  await page.locator("#sign").fill("poes");
  await page.locator(".language").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "nl");
  await expect(page.locator("#sign")).toHaveValue("poes");
  await expect(page.locator(".answer b")).toHaveText("Kat");
});

test("switching language keeps the page and the place", async ({ page }) => {
  await page.goto("/work/smog");
  await scroll(page, 1500);
  await page.locator(".language").click();
  await expect(page).toHaveURL("/en/work/smog");
  await expect
    .poll(() => page.evaluate(() => Math.abs(scrollY - 1500)))
    .toBeLessThan(200);
});

/** Which project's words are shown, and which project's picture is on top. */
const onScreen = () => {
  const works = [...document.querySelectorAll(".work")];
  const shown = works.map((work) =>
    Number(getComputedStyle(work.querySelector(".credit") as Element).opacity),
  );
  const window = document.querySelector(".window")?.getBoundingClientRect();
  /** The project whose picture is on top, so far down the frame. */
  const picture = (part: number) => {
    const { top = 0, height = 0 } = window ?? {};
    const work = document
      .elementsFromPoint(innerWidth / 2, top + height * part)
      .map((element) => element.closest(".work"))
      .find(Boolean);
    return work ? works.indexOf(work) : -1;
  };
  return {
    whole: shown.every((value) => value === 0 || value === 1),
    words: shown.indexOf(1),
    count: shown.filter(Boolean).length,
    // Just above and just below the middle, where the words change.
    pictures: [picture(0.4), picture(0.6)],
  };
};

test("the words belong to the picture, wherever you stop", async ({ page }) => {
  await page.goto("/en");
  const [start, end] = await page.evaluate(() => {
    const box = document.querySelector(".works")?.getBoundingClientRect();
    return box
      ? [box.top + scrollY, box.bottom + scrollY - innerHeight * 1.05]
      : [0, 0];
  });
  expect(end).toBeGreaterThan(start);
  for (let i = 0; i <= 20; i++) {
    await scroll(page, start + ((end - start) * i) / 20);
    // They finish changing by themselves.
    await expect
      .poll(async () => {
        const { whole, count, words, pictures } = await page.evaluate(onScreen);
        return whole && count === 1 && pictures.includes(words);
      })
      .toBe(true);
  }
});

test("pressing a project's name opens that project", async ({ page }) => {
  for (const [i, { slug }] of studies.entries()) {
    await page.goto("/en");
    // With the next picture already on its way in, if there is one.
    const top = await page.evaluate((i) => {
      const works = document.querySelectorAll(".work");
      const box = works[i].getBoundingClientRect();
      const seen = works[i + 1] ? 0.75 : 1.05;
      return box.bottom + scrollY - innerHeight * seen;
    }, i);
    await scroll(page, top);
    const name = page.locator(".credit h2").nth(i);
    await expect(name.locator("..")).toHaveCSS("opacity", "1");
    // Fails when anything else lies over the name.
    await name.click({ position: { x: 20, y: 15 } });
    await expect(page).toHaveURL(`/en/work/${slug}`);
  }
});

test("the names beside the film say which site is up", async ({
  page,
  isMobile,
}) => {
  await page.goto("/en");
  const up = page.locator(".sites .up");
  await expect(up).toHaveText("Atelier 4");
  await expect(page.locator(".sites a")).toHaveCount(studies.length);
  test.skip(isMobile, "There is nothing to point with on a phone.");
  await page.getByRole("link", { name: "SMOG & Co", exact: true }).hover();
  await expect(up).toHaveText("SMOG & Co");
});

test("everyone in the statement leads to their project", async ({ page }) => {
  await page.goto("/en");
  const link = page.getByRole("link", { name: /a bed near the hospital/ });
  await expect(link).toHaveAttribute("href", "/en/work/stay-close");
  await expect(page.locator(".belief a")).toHaveCount(studies.length);
});

test("a sign can be looked up in other words, and with a typo", async ({
  page,
}) => {
  await page.goto("/en/work/smog");
  const field = page.getByLabel("Look up a word in Dutch");
  const answer = page.locator(".answer");
  await expect(answer).toHaveText("Autobus bus or lorry");
  await field.fill("poes");
  await expect(answer).toHaveText("Kat cat");
  await expect(page.locator(".clip video")).toHaveAttribute("src", /kat/);
  await page.getByRole("button", { name: "vlindr" }).click();
  await expect(field).toHaveValue("vlindr");
  await expect(answer).toHaveText("Vlinder butterfly");
  await field.fill("olifant");
  await expect(answer).toContainText("isn’t among these nine");
  // Nothing found is nothing shown, not the sign before it.
  await field.press("Enter");
  await expect(page.locator(".clip")).toBeDisabled();
  await expect(page.locator(".clip video")).toHaveCSS("opacity", "0");
});

test("a city changes the four blocks", async ({ page }) => {
  await page.goto("/en/work/atelier-4");
  await expect(page.locator('[data-city="leuven"]:visible')).toHaveCount(4);
  await page.locator("label", { hasText: "Ghent" }).click();
  await expect(page.locator('[data-city="gent"]:visible')).toHaveCount(4);
  await expect(page.locator('[data-city="leuven"]:visible')).toHaveCount(0);
});

test("a question opens, and the one before it closes", async ({ page }) => {
  await page.goto("/en/work/ichtus-leuven");
  const open = page.locator(".questions [open] summary");
  await expect(open).toHaveText("Can I come on my own?");
  await page.getByText("Do I need to be a Christian to come?").click();
  await expect(open).toHaveText("Do I need to be a Christian to come?");
});

test("a project's picture keeps its place on the way to its page", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "On a phone the film is square.");
  await page.goto("/en");
  const top = await page.evaluate(
    () =>
      (document.querySelector(".works")?.getBoundingClientRect().top ?? 0) + 60,
  );
  await scroll(page, top);
  const before = await page.locator(".work .panel").first().boundingBox();
  await page.locator(".work a").first().click();
  await expect(page).toHaveURL(`/en/work/${studies[0].slug}`);
  const after = await page.locator(".cover .panel").boundingBox();
  if (!before || !after) throw new Error("There is no picture");
  for (const side of ["x", "y", "width"] as const)
    expect(Math.abs(before[side] - after[side]), side).toBeLessThan(2);
});

test("a film plays in view and stops when asked", async ({ page }) => {
  await page.goto("/en/work/smog");
  const paused = () =>
    page
      .locator(".cover video")
      .evaluate((film: HTMLVideoElement) => film.paused);
  await expect.poll(paused).toBe(false);
  await page.getByRole("button", { name: /Pause the film/ }).click();
  await expect.poll(paused).toBe(true);
  await page.getByRole("button", { name: /Play the film/ }).click();
  await expect.poll(paused).toBe(false);
});

test("with less motion the film waits and nothing is missing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const films: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".mp4")) films.push(request.url());
  });
  await page.goto("/en");
  await expect(
    page.getByRole("button", { name: /Play the film/ }),
  ).toBeVisible();
  for (const credit of await page.locator(".credit").all())
    await expect(credit).toHaveCSS("opacity", "1");
  expect(films).toEqual([]);
});

test("the keyboard reaches the content and every project", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "A phone has no Tab key.");
  await page.goto("/en");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  for (const { slug } of studies) {
    const link = page.locator(`.work a[data-slug="${slug}"]`);
    for (let i = 0; i < 20; i++) {
      if (await link.evaluate((it) => it === document.activeElement)) break;
      await page.keyboard.press("Tab");
    }
    await expect(link).toBeFocused();
    await expect(link.locator(".credit")).toHaveCSS("opacity", "1");
  }
});

// What a page may cost in kilobytes, read from top to bottom. A phone here is
// WebKit, which takes the larger HEVC film where it has no AV1.
for (const { path, desktop, phone } of [
  { path: "/en", desktop: 1700, phone: 2700 },
  { path: "/en/work/atelier-4", desktop: 2700, phone: 3700 },
  { path: "/en/work/smog", desktop: 1600, phone: 1900 },
])
  test(`${path} stays light`, async ({ page, isMobile }) => {
    const files: Promise<number>[] = [];
    page.on("response", (response) => {
      // A film plays from memory, which looks like a second download.
      if (response.url().startsWith("blob:")) return;
      files.push(
        response.body().then(
          ({ length }) => length,
          () => 0,
        ),
      );
    });
    await page.goto(path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      const { scrollHeight } = document.documentElement;
      for (let top = 0; top < scrollHeight; top += 300) {
        scrollTo({ top, behavior: "instant" });
        await new Promise((next) => setTimeout(next, 30));
      }
    });
    await page.waitForLoadState("networkidle");
    const sizes = await Promise.all(files);
    const bytes = sizes.reduce((sum, size) => sum + size, 0);
    expect(bytes / 1000).toBeLessThan(isMobile ? phone : desktop);
  });

test("the longer texts light up word by word", async ({ page }) => {
  await page.goto("/en");
  for (const text of [".belief .read", ".about .read"]) {
    const words = page.locator(`${text} .word`);
    /** Puts the top of the text at a part of the height of the window. */
    const place = (part: number) =>
      page.locator(text).evaluate((it, part) => {
        const { top } = it.getBoundingClientRect();
        scrollBy({ top: top - innerHeight * part, behavior: "instant" });
      }, part);
    await place(0.7);
    await expect(words.last()).not.toHaveCSS("color", INK);
    await place(-0.4);
    await expect(words.last()).toHaveCSS("color", INK);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(".about .word").last()).toHaveCSS("color", INK);
});

test("a photo opens as large as the screen and closes in its place", async ({
  page,
}) => {
  await page.goto("/en/archive");
  const photos = page.locator(".together button");
  const viewer = page.locator(".viewer");
  await photos.nth(1).click();
  await expect(viewer).toBeVisible();
  await expect(viewer.locator("img")).toHaveAttribute("alt", /quay in Porto/);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).toHaveAttribute("alt", /wooden boats/);
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.locator(".count")).toHaveText(/^4 \/ \d+$/);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(photos.nth(3)).toBeFocused();
});

test("the lights in the footer come on once it is in view", async ({
  page,
}) => {
  await page.goto("/en/archive");
  const evening = page.locator(".evening");
  await expect(evening).toHaveAttribute("data-off");
  await page.locator(".foot .rows").scrollIntoViewIfNeeded();
  await expect(evening).not.toHaveAttribute("data-off");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(evening).not.toHaveAttribute("data-off");
});

test("a message is sent and answered on the page", async ({ page }) => {
  await page.goto("/en/contact");
  const send = page.getByRole("button", { name: "Send" });
  // Past the browser's own check, to see the one of the site.
  await page.locator(".letter").evaluate((form: HTMLFormElement) => {
    form.noValidate = true;
  });
  await page.getByLabel("Your message").fill("Hello from a test");
  await send.click();
  await expect(page.getByRole("alert")).toHaveText(/valid email address/);
  await expect(page.getByLabel("Your message")).toHaveValue(
    "Hello from a test",
  );
  await page.getByLabel("your email address").fill("test@example.com");
  await send.click();
  await expect(page.locator(".mine")).toHaveText("Hello from a test");
  await expect(page.locator(".answer")).toContainText("test@example.com");
  await expect(page.locator(".answer")).toBeFocused();
  await expect(page.locator(".letter")).toHaveCount(0);
});

test("a message arrives without JavaScript too", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/contact");
  await page.getByLabel("Je bericht").fill("Dag uit een test");
  await page.getByLabel("je e-mailadres").fill("test@example.com");
  await page.getByRole("button", { name: "Verstuur" }).click();
  await expect(page.locator(".answer")).toContainText("Bedankt");
  await context.close();
});
