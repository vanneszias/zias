/** A heading's text as an anchor, for the chapter list of a long page. */
export const anchor = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The plain text of a Portable Text block. */
export const plain = (block: object) =>
  ((block as { children?: { text?: string }[] }).children ?? [])
    .map((child) => child.text ?? "")
    .join("");

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};
/** Text that is safe inside XML. */
export const xml = (text: string) =>
  text.replace(/[&<>"']/g, (letter) => entities[letter]);

/** The ten slashes in the header and the minutes left, `part` of the way through a text. */
export function reading(part: number, minutes: number) {
  const steps = Math.min(10, Math.max(0, Math.floor(part * 10)));
  return {
    read: "/".repeat(steps),
    left: "/".repeat(10 - steps),
    minutes: Math.min(minutes, Math.max(1, Math.ceil(minutes * (1 - part)))),
  };
}
