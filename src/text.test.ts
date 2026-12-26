import { describe, expect, test } from "bun:test";
import { anchor, plain, reading, xml } from "./text";

test("a heading becomes an anchor", () => {
  expect(anchor("1.2 What’s open?")).toBe("1-2-what-s-open");
  expect(anchor("  Één café, twee! ")).toBe("een-cafe-twee");
});

test("a block gives its text without the markup", () => {
  expect(plain({ children: [{ text: "One " }, {}, { text: "two" }] })).toBe(
    "One two",
  );
  expect(plain({})).toBe("");
});

test("text in the feed can't break the XML", () => {
  expect(xml(`<a> & "b" 'c'`)).toBe(
    "&lt;a&gt; &amp; &quot;b&quot; &apos;c&apos;",
  );
});

describe("reading progress", () => {
  test("starts empty with all the time left", () => {
    expect(reading(0, 12)).toEqual({
      read: "",
      left: "//////////",
      minutes: 12,
    });
  });
  test("halfway is five slashes and half the time", () => {
    expect(reading(0.5, 12)).toEqual({
      read: "/////",
      left: "/////",
      minutes: 6,
    });
  });
  test("stays within its limits above and below the text", () => {
    expect(reading(-3, 12)).toEqual({
      read: "",
      left: "//////////",
      minutes: 12,
    });
    expect(reading(4, 12)).toEqual({
      read: "//////////",
      left: "",
      minutes: 1,
    });
  });
});
