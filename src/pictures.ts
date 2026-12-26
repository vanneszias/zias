// Every picture of the site, by its place under src: "work/smog/sign". The
// folder holds one large file each. The build makes the sizes a screen can
// ask for in AVIF, and one webp for browsers without it.
const avif = import.meta.glob<string>("./{home,work,archive,foot}/**/*.webp", {
  eager: true,
  import: "default",
  query: "?w=480;800;1200;1600;2200;2880&quality=62&format=avif&as=srcset",
});
const webp = import.meta.glob<{ src: string; width: number; height: number }>(
  "./{home,work,archive,foot}/**/*.webp",
  {
    eager: true,
    import: "default",
    query: "?w=1600&format=webp&as=meta:src;width;height",
  },
);

export function picture(name: string) {
  const file = `./${name}.webp`;
  if (!webp[file]) throw new Error(`There is no picture src/${name}.webp`);
  const { src, width, height } = webp[file];
  return { avif: avif[file], webp: src, width, height };
}

const films = import.meta.glob<string>("./{home,work/*}/film.*.mp4", {
  eager: true,
  import: "default",
  query: "?url",
});

/** The addresses of a film by size and codec: { "wide.av1": …, "phone.hevc": … }. */
export function reel(folder: string) {
  const start = `./${folder}/film.`;
  const files = Object.entries(films).filter(([file]) =>
    file.startsWith(start),
  );
  if (!files.length) throw new Error(`There is no film in src/${folder}`);
  return Object.fromEntries(
    files.map(([file, url]) => [file.slice(start.length, -4), url]),
  );
}
