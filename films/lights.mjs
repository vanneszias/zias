// node films/lights.mjs : takes the photo of the camp apart for the footer, into
// the evening with the lights off, only the lights, and their glow. The first
// two added up are the photo again (src/components/Lights.astro).
import sharp from "sharp";

const photo = sharp("src/archive/camp-lights.webp").removeAlpha();
const { data, info } = await photo.raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const raw = { width, height, channels: 3 };
// What is around every point, so without anything as small as a light.
const around = await photo.clone().median(25).raw().toBuffer();

// A light is much brighter than the dark around it. The string in the sky at
// the top stays as it is.
const found = Buffer.alloc(width * height);
for (let i = Math.round(height * 0.36) * width; i < found.length; i++) {
  const at = i * 3;
  const dark = Math.max(around[at], around[at + 1], around[at + 2]) < 45;
  if (dark && data[at] - around[at] > 14) found[i] = 255;
}
const mask = await sharp(found, { raw: { width, height, channels: 1 } })
  .blur(3)
  .linear(4, 0)
  .extractChannel(0)
  .raw()
  .toBuffer();

const evening = Buffer.alloc(data.length);
const lights = Buffer.alloc(data.length);
for (let i = 0; i < data.length; i++) {
  const part = mask[Math.floor(i / 3)] / 255;
  evening[i] = data[i] + (around[i] - data[i]) * part;
  lights[i] = Math.max(0, data[i] - evening[i]);
}
const blurred = (size) => sharp(lights, { raw }).blur(size).raw().toBuffer();
const [near, far] = await Promise.all([blurred(5), blurred(22)]);
const glow = Buffer.from(near.map((n, i) => Math.min(255, n * 4 + far[i] * 9)));

const save = (pixels, name, quality) =>
  sharp(pixels, { raw }).webp({ quality }).toFile(`src/foot/${name}.webp`);
await Promise.all([
  save(evening, "evening", 90),
  save(lights, "lights", 90),
  save(glow, "glow", 80),
]);
