import { describe, expect, test } from "bun:test";
import { existsSync, statSync } from "node:fs";
import { studies } from ".";
import type { Shot, Text } from "./types";

const folder = (slug: string) => `${import.meta.dir}/${slug}`;

/** Every text in a study, with where it is. */
function texts(value: unknown, place = ""): [string, Text][] {
  if (!value || typeof value !== "object") return [];
  if ("nl" in value && "en" in value) return [[place, value as Text]];
  return Object.entries(value).flatMap(([key, inner]) =>
    texts(inner, `${place}.${key}`),
  );
}

test("every project has an address of its own", () => {
  expect(new Set(studies.map(({ slug }) => slug)).size).toBe(studies.length);
});

for (const study of studies)
  describe(study.name, () => {
    const shots: Shot[] = study.chapters.flatMap(({ beside, blocks }) => [
      ...(Array.isArray(beside) ? beside : []),
      ...(blocks ?? []).flatMap((block) =>
        block.kind === "shot"
          ? [block.shot]
          : block.kind === "row"
            ? block.shots
            : [],
      ),
    ]);

    test("has its film, its covers and every picture it shows", () => {
      const files = [
        ...["wide", "desk", "phone"].flatMap((size) => [
          `film.${size}.av1.mp4`,
          `film.${size}.hevc.mp4`,
        ]),
        ...["film.webp", "wide.webp", "tall.webp", "face.webp"],
        ...shots.map(({ image }) => `${image}.webp`),
      ];
      const missing = files.filter(
        (file) => !existsSync(`${folder(study.slug)}/${file}`),
      );
      expect(missing).toEqual([]);
    });

    test("shows the part to try, if it has one", () => {
      const places = study.chapters.flatMap(({ beside, blocks }) => [
        beside === "try",
        ...(blocks ?? []).map(({ kind }) => kind === "try"),
      ]);
      const has = existsSync(`${folder(study.slug)}/Try.astro`);
      expect(places.filter(Boolean)).toHaveLength(has ? 1 : 0);
    });

    test("keeps its films light", () => {
      const size = (file: string) =>
        statSync(`${folder(study.slug)}/${file}`).size;
      const most = { wide: 3_300_000, desk: 1_900_000, phone: 1_700_000 };
      for (const [name, bytes] of Object.entries(most))
        expect(size(`film.${name}.av1.mp4`), name).toBeLessThan(bytes);
    });

    test("is written in both languages, with no other tags than agreed", () => {
      for (const [place, text] of texts(study))
        for (const words of [text.nl, text.en]) {
          expect(words.trim(), place).not.toBe("");
          expect(
            words.replace(/<\/?(em|code)>|<a href="[^"]+">|<\/a>/g, ""),
            place,
          ).not.toMatch(/[<>]/);
        }
    });

    test("has chapters that can be linked to", () => {
      const ids = study.chapters.map(({ id }) => id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
    });
  });
