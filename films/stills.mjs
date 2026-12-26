// node films/stills.mjs [project|home]... : makes every picture of the site.
// One large webp each. The site cuts them to size when it is built.
import { execFile, execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile);
const save = (image, to, quality = 88) =>
  image.webp({ quality }).toFile(`src/${to}.webp`);
const fit = (from, width) =>
  sharp(from).resize({ width, withoutEnlargement: true });

/** Films one moment of a set and gives back the picture. */
async function moment(set, at, size, samples = 64) {
  const out = `films/out/${size}`;
  await run(
    "node",
    [
      ...["films/render.mjs", set, "--at", at, "--size", size],
      ...["--samples", samples, "--out", out],
    ].map(String),
  );
  return `${out}/${set.replace(":", "-")}-${at}.png`;
}
/** The first frame of a film, so the picture turns into it without a jump. */
function poster(set) {
  const to = `films/out/${set}-poster.png`;
  execFileSync("ffmpeg", [
    ...["-v", "error", "-y", "-i", `films/out/${set}.mkv`],
    ...["-frames:v", "1", to],
  ]);
  return fit(to, 2880);
}
/** The homepage picture of a project: wide for a desktop, tall for a phone. */
async function covers(set, wide, tall) {
  await save(
    sharp(await moment(set, wide, "3200x1502")),
    `work/${set}/wide`,
    84,
  );
  await save(
    sharp(await moment(set, tall, "1440x2146")),
    `work/${set}/tall`,
    84,
  );
}
/** The frames of each clip in which the sign is made. */
const signs = {
  autobus: [58, 150],
  blij: [48, 136],
  drinken: [62, 160],
  helpen: [45, 140],
  huis: [52, 140],
  kat: [40, 140],
  knuffel: [44, 150],
  slapen: [44, 102],
  vlinder: [48, 150],
};
/** Part of a capture, exactly as it is on the client's own screen. */
const detail = (from, left, top, width, height) =>
  sharp(`films/in/${from}`).extract({ left, top, width, height });

/** Several details of the same size, each from its own height, in one file. */
async function strip(files, [width, height], to) {
  const pictures = await Promise.all(
    files.map(async ([file, top], i) => ({
      input: await detail(file, 0, top, width, height).toBuffer(),
      left: i * width,
      top: 0,
    })),
  );
  const create = { width: files.length * width, height, channels: 3 };
  await save(
    sharp({ create: { ...create, background: "#000" } }).composite(pictures),
    to,
    88,
  );
}
/** Who a project began with, small, for the statement on the homepage. */
const face = (slug, image) =>
  save(
    image.resize(720, 345, { fit: "cover", position: "attention" }),
    `work/${slug}/face`,
  );

const tasks = {
  async home() {
    await save(poster("home"), "home/film");
  },
  async "atelier-4"() {
    await save(poster("atelier-4"), "work/atelier-4/film");
    await covers("atelier-4", 5.4, 7);
    const size = "2880x1620";
    await save(
      sharp(await moment("atelier-4", 3.35, size)),
      "work/atelier-4/blocks",
    );
    // The four blocks of every city, as its own page shows them.
    for (const city of ["gent", "antwerpen", "leuven", "brussel", "mechelen"])
      await save(
        sharp({
          create: {
            width: 2560,
            height: 1640,
            channels: 3,
            background: "#fff",
          },
        }).composite(
          await Promise.all(
            [0, 1, 2, 3].map(async (i) => ({
              input: await fit(`films/in/atelier/${city}-${i}.png`)
                .resize(1280, 820)
                .toBuffer(),
              left: (i % 2) * 1280,
              top: Math.floor(i / 2) * 820,
            })),
          ),
        ),
        `work/atelier-4/city-${city}`,
      );
    await save(
      sharp(await moment("phones:atelier-form", 0, size)),
      "work/atelier-4/phones",
    );
    await face("atelier-4", sharp("src/work/atelier-4/blocks.webp"));
  },
  async "ichtus-leuven"() {
    const to = "work/ichtus-leuven";
    await save(poster("ichtus-leuven"), `${to}/film`);
    await covers("ichtus-leuven", 2, 3.2);
    await save(detail("ic-cal.png", 33, 1900, 1883, 2540), `${to}/calendar`);
    await save(fit("films/in/ichtus/worship.jpg", 2880), `${to}/worship`);
    await save(fit("films/in/ichtus/91.jpg", 1600), `${to}/table`);
    await save(fit("films/in/ichtus/78.jpg", 1600), `${to}/kitchen`);
    await save(fit("films/in/ichtus/79.jpg", 1600), `${to}/garden`);
    await face("ichtus-leuven", sharp("films/in/ichtus/91.jpg"));
  },
  async smog() {
    await save(poster("smog"), "work/smog/film");
    await covers("smog", 2.5, 0);
    // How a hand becomes a butterfly, in four frames of the clip.
    await strip(
      ["056", "060", "064", "110"].map((frame) => [
        `signs/vlinder/${frame}.jpg`,
        270,
      ]),
      [864, 729],
      "work/smog/frames",
    );
    // The same clip, and the name of its sponsor at the end.
    await strip(
      [
        ["signs/vlinder/110.jpg", 0],
        ["signs/vlinder/248.jpg", 90],
      ],
      [864, 990],
      "work/smog/sponsor",
    );
    // The clips the reader can look up: only the sign, without the end card.
    mkdirSync("src/work/smog/signs", { recursive: true });
    for (const [sign, [from, to]] of Object.entries(signs)) {
      const frames = ["-framerate", "25", "-start_number", String(from)];
      const crop = "crop=iw:ih*2/3:0:ih/3,crop=810:720";
      execFileSync("ffmpeg", [
        ...["-v", "error", "-y", ...frames],
        ...["-i", `films/in/signs/${sign}/%03d.jpg`],
        ...["-frames:v", String(to - from), "-vf", `${crop},format=yuv420p`],
        ...["-c:v", "libx264", "-preset", "veryslow", "-crf", "27"],
        ...["-movflags", "+faststart", `src/work/smog/signs/${sign}.mp4`],
      ]);
    }
    await save(
      detail("signs/autobus/098.jpg", 0, 360, 810, 720),
      "work/smog/sign",
      88,
    );
    await face("smog", detail("signs/vlinder/110.jpg", 0, 360, 864, 594));
  },
  async "stay-close"() {
    const to = "work/stay-close";
    await save(poster("stay-close"), `${to}/film`);
    await covers("stay-close", 6.5, 0);
    await save(fit("films/in/stay/house.png", 2600), `${to}/house`);
    // The cook at the stove. The whole room is already in the film.
    await save(
      detail("stay/kitchen.png", 1330, 350, 1230, 692),
      `${to}/kitchen`,
    );
    await save(detail("st-find.png", 103, 1317, 1743, 1983), `${to}/search`);
    await save(
      sharp(await moment("stay-close", 12, "2880x1620")),
      `${to}/lights`,
    );
    await face("stay-close", sharp("films/in/stay/house.png"));
  },
};

const wanted = process.argv.slice(2);
for (const [name, make] of Object.entries(tasks))
  if (!wanted.length || wanted.includes(name)) {
    await make();
    console.log(`${name}: pictures ready`);
  }
