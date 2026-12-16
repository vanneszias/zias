import { getEmDashCollection } from "emdash";
import { words } from "./copy";

/** The post that gets a page of its own instead of a place on the homepage. */
const THESIS = "thesis";

/** A heading's text as an anchor, for the chapter list of a long page. */
export const anchor = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The plain text of a Portable Text block. */
export const plain = (block: object) =>
  ((block as { children?: { text?: string }[] }).children ?? [])
    .map((child) => child.text ?? "")
    .join("");

/** The essays read on the homepage, newest first, and the thesis. */
export async function loadWriting(english: boolean) {
  const copy = words(english).writing;
  const { entries } = await getEmDashCollection("posts", {
    limit: 50,
    orderBy: { published_at: "desc" },
  });
  const posts = entries.filter((post) => post.id !== THESIS);
  const essays = posts.map((post, index) => {
    // What kind of piece it is: the most specific category it carries.
    const kinds = post.data.terms?.category ?? [];
    const kind =
      kinds.find((a) => !kinds.some((b) => b.parentId === a.id)) ?? kinds[0];
    const label = kind && (copy.kinds[kind.slug] ?? kind.label.toLowerCase());
    const minutes = post.data.read_time && `${post.data.read_time} min`;
    return {
      id: post.id,
      // Numbered in the order they were written, so a new post never renumbers the old ones.
      number: String(posts.length - index).padStart(2, "0"),
      title: post.data.title,
      meta: [label, minutes].filter(Boolean).join(" · "),
      excerpt: post.data.excerpt,
      lead: copy.leads[post.id] ?? post.data.excerpt,
      leadLang: copy.leads[post.id] ? "nl" : "en",
      published: post.data.publishedAt,
      content: post.data.content,
    };
  });
  return {
    essays,
    thesis: entries.find((post) => post.id === THESIS),
  };
}
