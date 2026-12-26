// node films/archive.mjs <folder> <photo>=<name>... : puts photos on the archive
// page, for example `node films/archive.mjs ~/Photos DSCF0528.jpg=porto-haze`.
// They keep enough pixels for a sharp screen, and lose what the camera wrote
// about them, like the place. Then add them to src/archive/index.ts.
import { join } from "node:path";
import sharp from "sharp";

const [folder, ...photos] = process.argv.slice(2);
for (const photo of photos) {
  const [from, name] = photo.split("=");
  await sharp(join(folder, from))
    .rotate()
    .resize(2880, 2880, { fit: "inside", withoutEnlargement: true })
    .toColorspace("srgb")
    .webp({ quality: 88 })
    .toFile(`src/archive/${name}.webp`);
}
