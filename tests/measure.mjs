// bun run measure [address] [--json]
// What a visitor pays for each page: bytes, requests, the largest paint and
// the work the browser does while the page is scrolled from top to bottom.
// Every page is read three times in a fresh browser; the table shows medians.
import { chromium } from "@playwright/test";

const address = process.argv[2]?.startsWith("http")
  ? process.argv[2]
  : "http://localhost:4401";
const pages = ["/en", "/en/work/atelier-4", "/en/work/smog", "/en/thesis"];
const screens = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  phone: {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  },
};
const median = (list) => list.sort((a, b) => a - b)[list.length >> 1];

async function visit(path, screen) {
  const browser = await chromium.launch({ channel: "chromium" });
  // A page that never settles ends the run with an error, not a silent wait.
  const limit = setTimeout(() => browser.close(), 60_000);
  const page = await (await browser.newContext(screen)).newPage();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Performance.enable");
  const kinds = new Map();
  const bytes = { Image: 0, Media: 0, other: 0 };
  let requests = 0;
  cdp.on("Network.responseReceived", ({ requestId, response, type }) => {
    if (!response.url.startsWith("http")) return;
    requests++;
    kinds.set(
      requestId,
      response.mimeType.startsWith("video") ? "Media" : type,
    );
  });
  cdp.on("Network.loadingFinished", ({ requestId, encodedDataLength }) => {
    const kind = kinds.get(requestId);
    if (kind) bytes[kind in bytes ? kind : "other"] += encodedDataLength;
  });
  await page.addInitScript(() => {
    window.seen = { paint: 0, shift: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.seen.paint = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.seen.shift += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const total = () => bytes.Image + bytes.Media + bytes.other;
  const busy = async () => {
    const { metrics } = await cdp.send("Performance.getMetrics");
    return metrics.find(({ name }) => name === "TaskDuration").value * 1000;
  };
  await page.goto(address + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const first = total();
  const { paint } = await page.evaluate(() => window.seen);
  const before = await busy();
  await page.evaluate(async () => {
    const end = document.documentElement.scrollHeight - innerHeight;
    for (let at = 0; at < end; at += 40) {
      scrollTo({ top: at, behavior: "instant" });
      await new Promise(requestAnimationFrame);
    }
  });
  const work = (await busy()) - before;
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  const { shift } = await page.evaluate(() => window.seen);
  const all = { ...bytes };
  clearTimeout(limit);
  await browser.close();
  return {
    first: first / 1000,
    whole: (all.Image + all.Media + all.other) / 1000,
    pictures: all.Image / 1000,
    films: all.Media / 1000,
    requests,
    paint,
    work,
    shift,
  };
}

const table = {};
for (const [name, screen] of Object.entries(screens))
  for (const path of pages) {
    const visits = [];
    for (let i = 0; i < 3; i++) {
      console.error(`${name} ${path} ${i + 1}/3`);
      visits.push(await visit(path, screen));
    }
    table[`${name} ${path}`] = Object.fromEntries(
      Object.keys(visits[0]).map((key) => [
        key,
        Number(
          median(visits.map((visit) => visit[key])).toFixed(
            key === "shift" ? 3 : 0,
          ),
        ),
      ]),
    );
  }
if (process.argv.includes("--json")) console.log(JSON.stringify(table));
else {
  console.log("Bytes in kB, paint and scroll work in ms.");
  console.table(table);
}
