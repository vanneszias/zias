import type { AstroComponentFactory } from "astro/runtime/server/index.js";

// The part of each project the reader can use on its page: the Try.astro in
// its folder. A study says where it goes, with "try".
const parts = import.meta.glob<{ default: AstroComponentFactory }>(
  "./*/Try.astro",
  { eager: true },
);

/** A project's part, or nothing for a project without one. */
export const loadTry = (slug: string) => parts[`./${slug}/Try.astro`]?.default;
