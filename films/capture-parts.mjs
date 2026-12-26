// node films/capture-parts.mjs : takes the four live sites apart for the
// homepage film. Every part is one element, photographed alone on nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const out = new URL("./in/parts/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const sites = {
  atelier: {
    url: "https://ateliervier.be/gent",
    page: [1440, 962],
    parts: {
      header: [".site-header", ".city-bar"],
      title: [".hero .q:nth-of-type(1)", "h1"],
      mark: ["four"],
      photo: ["figure.photo"],
      text: ["closing"],
      button: [".btn--signal"],
    },
  },
  ichtus: {
    url: "https://ichtusleuven.be",
    page: [1440, 732],
    parts: {
      header: [".site-header"],
      title: ["main h2"],
      photo: [".hero__media"],
      text: [".lead"],
      button: [".button--primary", ".button--secondary"],
    },
  },
  stay: {
    url: "https://www.stayclose.care/nl",
    page: [1440, 800],
    parts: {
      photo: [".hero--backdrop"],
      header: [".site-header"],
      title: ["h1"],
      text: ["h1 ~ p, h1 ~ * p"],
      button: ["section .btn--secondary", "section .btn--ghost"],
    },
  },
  smog: {
    url: "https://app.smog.vlaanderen/gestures",
    page: [390, 794],
    parts: {},
  },
};

const browser = await chromium.launch();
const layout = {};
await Promise.all(
  Object.entries(sites).map(async ([name, { url, page: size, parts }]) => {
    const page = await browser.newPage({
      viewport: { width: size[0], height: size[1] },
      deviceScaleFactor: 3,
      locale: "nl-BE",
      reducedMotion: "reduce",
    });
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(3000);
    await page.evaluate(() => {
      for (const button of document.querySelectorAll("button"))
        if (
          /noodzakelijke|zonder analytics|without analytics/i.test(
            button.textContent,
          )
        )
          button.click();
    });
    await page.waitForTimeout(1000);
    if (name === "smog") {
      await page.locator("input").first().fill("vlinder");
      await page.waitForTimeout(1200);
      await page.getByText("Vlinder", { exact: true }).first().click();
      await page.waitForTimeout(3500);
    }
    // Mark the elements that make up each part.
    const found = await page.evaluate(
      ({ name, parts }) => {
        const marks = {};
        const mark = (part, elements) => {
          marks[part] = elements.filter(Boolean).length;
          for (const element of elements.filter(Boolean))
            element.dataset.part = part;
        };
        const all = (selector) =>
          [...document.querySelectorAll(selector)].filter((e) => {
            const box = e.getBoundingClientRect();
            return box.width > 0 && box.top < innerHeight && box.bottom > 0;
          });
        if (name === "atelier") {
          const [title, four, photo, text] = all("main .q");
          mark("header", [...all(".site-header"), ...all(".city-bar")]);
          mark("title", [title]);
          mark("mark", [four]);
          mark("photo", [photo]);
          mark("text", [text]);
          mark("button", [text.querySelector(".btn")]);
        } else if (name === "smog") {
          const player = document.querySelector("mux-player");
          const near = (test) => all("main *, body *").filter(test).at(-1);
          mark("header", [all("header")[0]]);
          mark("title", [
            near(
              (e) =>
                e.children.length === 0 && e.textContent.trim() === "Vlinder",
            )?.parentElement,
          ]);
          mark("text", [
            near(
              (e) =>
                e.children.length === 0 &&
                e.textContent.trim().toLowerCase() === "dieren",
            ),
          ]);
          const box = player?.getBoundingClientRect();
          marks.clip = box && [box.x, box.y, box.width, box.height];
        } else
          for (const [part, selectors] of Object.entries(parts))
            mark(part, selectors.flatMap((s) => all(s)).slice(0, 2));
        return marks;
      },
      { name, parts },
    );
    console.log(name, page.url(), JSON.stringify(found));
    layout[name] = { page: size, clip: found.clip, parts: {} };
    await page.addStyleTag({
      content: `html,body{background:none!important}
        html[data-only] *{visibility:hidden!important}
        html[data-only] .shown,html[data-only] .shown *{visibility:visible!important}
        html[data-only] .shown .gone,html[data-only] .shown .gone *{visibility:hidden!important}`,
    });
    for (const part of Object.keys(found).filter(
      (k) => k !== "clip" && found[k],
    )) {
      const box = await page.evaluate((part) => {
        document.documentElement.dataset.only = "";
        const box = [1e4, 1e4, 0, 0];
        for (const e of document.querySelectorAll("[data-part]")) {
          const mine = e.dataset.part === part;
          e.classList.toggle("shown", mine);
          e.classList.toggle("gone", !mine);
          if (!mine) continue;
          const r = e.getBoundingClientRect();
          box[0] = Math.min(box[0], r.left);
          box[1] = Math.min(box[1], r.top);
          box[2] = Math.max(box[2], r.right);
          box[3] = Math.max(box[3], r.bottom);
        }
        return box;
      }, part);
      const pad = 12;
      const [x, y] = [
        Math.max(0, Math.floor(box[0] - pad)),
        Math.max(0, Math.floor(box[1] - pad)),
      ];
      const clip = {
        x,
        y,
        width: Math.min(size[0], Math.ceil(box[2] + pad)) - x,
        height: Math.min(size[1], Math.ceil(box[3] + pad)) - y,
      };
      await page.screenshot({
        path: `${out}${name}-${part}.png`,
        clip,
        omitBackground: true,
      });
      layout[name].parts[part] = [clip.x, clip.y, clip.width, clip.height];
    }
  }),
);
writeFileSync(`${out}layout.json`, JSON.stringify(layout, null, 1));
await browser.close();
