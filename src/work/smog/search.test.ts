import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { search, signs } from "./search";

test("every word leads to its sign, and every sign has its clip", () => {
  for (const { name, words } of signs) {
    for (const word of words) expect(search(word)?.name, word).toBe(name);
    const clip = `${import.meta.dir}/signs/${name.toLowerCase()}.mp4`;
    expect(existsSync(clip), clip).toBe(true);
  }
});

test("a beginning or a small typo is enough", () => {
  expect(search("vli")?.name).toBe("Vlinder");
  expect(search("vlindr")?.name).toBe("Vlinder");
  expect(search(" Camoin ")).toBeUndefined();
  expect(search("camin")?.name).toBe("Autobus");
});

test("an unknown word finds nothing, instead of something else", () => {
  for (const word of ["", "v", "bed", "olifant", "zzz"])
    expect(search(word), word).toBeUndefined();
});
