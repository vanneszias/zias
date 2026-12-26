/** A sign the reader can look up, with the words that lead to it. */
export interface Sign {
  name: string;
  /** What it means, for an English reader. */
  meaning: string;
  /** Every word here finds this sign first in the real app too. */
  words: string[];
}

export const signs: Sign[] = [
  {
    name: "Autobus",
    meaning: "bus or lorry",
    words: ["autobus", "camion", "vrachtwagen"],
  },
  { name: "Vlinder", meaning: "butterfly", words: ["vlinder"] },
  { name: "Kat", meaning: "cat", words: ["kat", "poes"] },
  { name: "Huis", meaning: "house", words: ["huis", "thuis"] },
  { name: "Blij", meaning: "happy", words: ["blij", "gelukkig"] },
  { name: "Drinken", meaning: "to drink", words: ["drinken"] },
  { name: "Slapen", meaning: "to sleep", words: ["slapen"] },
  { name: "Knuffel", meaning: "hug", words: ["knuffel", "knuffelen"] },
  { name: "Helpen", meaning: "to help", words: ["helpen", "hulp"] },
];

/** How many letters have to change to get from one word to the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    row = next;
  }
  return row[b.length];
}

/** The sign for a word: the word itself, its beginning, or a small typo in it. */
export function search(text: string): Sign | undefined {
  const query = text.trim().toLowerCase();
  if (query.length < 2) return;
  const find = (matches: (word: string) => boolean) =>
    signs.find(({ words }) => words.some(matches));
  return (
    find((word) => word === query) ??
    find((word) => word.startsWith(query)) ??
    (query.length > 3 ? find((word) => distance(word, query) < 2) : undefined)
  );
}
