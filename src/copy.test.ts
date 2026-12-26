import { describe, expect, test } from "bun:test";
import { link, split, words } from "./copy";

describe("addresses", () => {
  test("Dutch has no prefix, English lives under /en", () => {
    expect(link("nl")).toBe("/");
    expect(link("en")).toBe("/en");
    expect(link("nl", "/thesis")).toBe("/thesis");
    expect(link("en", "/work/smog")).toBe("/en/work/smog");
    expect(link("en", "", "#werk")).toBe("/en#werk");
  });
  test("an address leads back to its page and language", () => {
    for (const lang of ["nl", "en"] as const)
      for (const path of ["/", "/thesis", "/work/smog"])
        expect(split(link(lang, path))).toEqual({ lang, path });
    expect(split("/en")).toEqual({ lang: "en", path: "/" });
  });
  test("a page that only starts with the letters en is Dutch", () => {
    expect(split("/england")).toEqual({ lang: "nl", path: "/england" });
  });
});

test("both languages say something everywhere", () => {
  const empty: string[] = [];
  const look = (value: unknown, place: string) => {
    if (typeof value === "string" && !value.trim()) empty.push(place);
    else if (value && typeof value === "object")
      for (const [key, inner] of Object.entries(value))
        look(inner, `${place}.${key}`);
  };
  look(words("nl"), "nl");
  look(words("en"), "en");
  // The colophon has no date, and English puts both words after the minutes.
  expect(empty).toEqual([
    "nl.legal.imprint.note",
    "en.writing.left.0",
    "en.legal.imprint.note",
  ]);
});
