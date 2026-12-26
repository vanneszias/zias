import { resolve } from "./resolve";

// Switching language: the same place on the page, with the words changing and
// everything the reader filled in or opened as they left it.
// The page before leaves a note, and the head of the page after picks it up
// (Sheet.astro).
const root = document.documentElement;
const words = [...document.querySelectorAll<HTMLElement>("[data-word]")];
const fields = [...document.querySelectorAll<HTMLInputElement>(".try input")];
const folds = [
  ...document.querySelectorAll<HTMLDetailsElement>(".try details"),
];
const room = () => root.scrollHeight - innerHeight;

document.querySelector(".language")?.addEventListener("click", () => {
  sessionStorage.setItem(
    "language",
    JSON.stringify({
      at: room() ? scrollY / room() : 0,
      words: words.map((word) => word.textContent),
      fields: fields.map(({ value, checked }) => ({ value, checked })),
      folds: folds.map(({ open }) => open),
    }),
  );
});
if (root.dataset.switched) {
  const before = JSON.parse(root.dataset.switched);
  folds.forEach((fold, i) => {
    fold.open = before.folds[i] ?? fold.open;
  });
  // Once the parts themselves listen, so they work out the rest.
  document.addEventListener("DOMContentLoaded", () => {
    fields.forEach((field, i) => {
      Object.assign(field, before.fields[i]);
      field.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
  scrollTo({ top: before.at * room(), behavior: "instant" });
  words.forEach((word, i) => {
    resolve(word, word.textContent ?? "", before.words[i] ?? "");
  });
}
