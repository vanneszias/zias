// bun run film <set> [--at 1,2.5] [--samples 32] [--size 2880x1620] [--out dir]
// Films a set in headless Chromium and hands the frames to ffmpeg. Four
// browsers each take a quarter of a film. `--at` makes stills instead.
import { spawn } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    at: { type: "string" },
    samples: { type: "string", default: "32" },
    size: { type: "string", default: "2880x1620" },
    out: { type: "string", default: "films/out" },
    workers: { type: "string", default: "4" },
  },
});
// `phones:smog` is the scene called smog in the set phones.
const [film] = positionals;
const [set, scene = ""] = film.split(":");
const name = film.replace(":", "-");
const [width, height] = values.size.split("x").map(Number);
const here = new URL(".", import.meta.url).pathname;
const modules = join(here, "../node_modules/three/build");
mkdirSync(values.out, { recursive: true });

const chrome = process.env.CHROME ?? chromium.executablePath();

const types = {
  ".js": "text/javascript",
  ".html": "text/html",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const page = `<!doctype html><script type="importmap">{"imports":{"three":"/three/three.module.js"}}</script><body><script type="module">
addEventListener("unhandledrejection", (e) => fetch("/log", { method: "POST", body: String(e.reason?.stack ?? e.reason) }));
addEventListener("error", (e) => fetch("/log", { method: "POST", body: e.message }));
const warn = console.error; console.error = (...a) => { fetch("/log", { method: "POST", body: a.join(" ").slice(0, 600) }); warn(...a); };
import("/sets/${set}.js");</script>`;

const raw = ["-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${width}x${height}`];
const ffmpeg = (args) =>
  spawn("ffmpeg", ["-v", "fatal", "-y", ...args], {
    stdio: ["pipe", "inherit", "inherit"],
  });
const ended = (child) =>
  new Promise((resolve, reject) =>
    child.on("close", (code) =>
      code ? reject(new Error(`exit ${code}`)) : resolve(),
    ),
  );

// Leave no browser or profile behind, also when a render is stopped halfway.
const running = new Set();
process.on("exit", () => {
  for (const { browser, profile } of running) {
    browser.kill("SIGKILL");
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
  }
});
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
  process.on(signal, () => process.exit(1));

function work(part, parts, target) {
  return new Promise((resolve, reject) => {
    const moments = values.at?.split(",");
    let encoder;
    let browser;
    const server = createServer(async (request, response) => {
      const { pathname, searchParams } = new URL(
        request.url,
        "http://localhost",
      );
      if (request.method === "POST") {
        const chunks = [];
        for await (const chunk of request) chunks.push(chunk);
        const body = Buffer.concat(chunks);
        if (pathname === "/log") {
          console.error(body.toString());
          browser.kill();
          server.close();
          return reject(new Error("The set failed"));
        }
        if (pathname === "/frame" && moments) {
          const still = ffmpeg([
            ...raw,
            "-i",
            "-",
            "-vf",
            "vflip",
            "-frames:v",
            "1",
            `${values.out}/${name}-${moments[searchParams.get("n")]}.png`,
          ]);
          still.stdin.end(body);
          await ended(still);
        } else if (pathname === "/frame") {
          encoder ??= ffmpeg([
            ...raw,
            "-r",
            "30",
            "-i",
            "-",
            "-vf",
            "vflip",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-qp",
            "8",
            "-pix_fmt",
            "yuv444p",
            target,
          ]);
          if (!encoder.stdin.write(body))
            await new Promise((next) => encoder.stdin.once("drain", next));
        }
        response.end();
        if (pathname === "/done") {
          browser.kill();
          server.close();
          if (encoder) {
            encoder.stdin.end();
            await ended(encoder);
          }
          resolve();
        }
        return;
      }
      if (pathname === "/")
        return response.setHeader("content-type", "text/html").end(page);
      const path = normalize(pathname);
      const file = path.startsWith("/three/")
        ? join(modules, path.slice(7))
        : join(here, path);
      try {
        response
          .setHeader(
            "content-type",
            types[extname(file)] ?? "application/octet-stream",
          )
          .end(readFileSync(file));
      } catch {
        response.writeHead(404).end();
      }
    });
    server.listen(0, "127.0.0.1", () => {
      const query = new URLSearchParams({
        scene,
        w: width,
        h: height,
        samples: values.samples,
        part,
        parts,
        ...(values.at && { at: values.at }),
      });
      const profile = mkdtempSync(join(tmpdir(), "film-"));
      browser = spawn(
        chrome,
        [
          "--headless=new",
          "--use-angle=metal",
          "--hide-scrollbars",
          `--user-data-dir=${profile}`,
          `http://127.0.0.1:${server.address().port}/?${query}`,
        ],
        { stdio: "ignore" },
      );
      running.add({ browser, profile });
    });
  });
}

const parts = values.at ? 1 : Number(values.workers);
const files = Array.from({ length: parts }, (_, part) =>
  join(values.out, `${set}.${part}.mkv`),
);
await Promise.all(files.map((file, part) => work(part, parts, file)));
if (!values.at) {
  const list = join(values.out, `${set}.txt`);
  writeFileSync(
    list,
    files.map((_, part) => `file '${set}.${part}.mkv'`).join("\n"),
  );
  const join_ = ffmpeg([
    "-f",
    "concat",
    "-i",
    list,
    "-c",
    "copy",
    join(values.out, `${set}.mkv`),
  ]);
  join_.stdin.end();
  await ended(join_);
}
console.log(`${film}: ready in ${values.out}`);
process.exit(0);
