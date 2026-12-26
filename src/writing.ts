import { getEmDashCollection } from "emdash";
import { type Lang, words } from "./copy";

/** The post that gets an address of its own instead of one under /writing. */
const THESIS = "thesis";

/** The essays, newest first, the thesis, and a list of them all. */
export async function loadWriting(lang: Lang) {
  const { writing: copy, thesis: about } = words(lang);
  const { entries } = await getEmDashCollection("posts", {
    orderBy: { published_at: "desc" },
  });
  const posts = entries.filter((post) => post.id !== THESIS);
  const essays = posts.map((post) => {
    // What kind of piece it is: the most specific category it carries.
    const kinds = post.data.terms?.category ?? [];
    const kind =
      kinds.find((a) => !kinds.some((b) => b.parentId === a.id)) ?? kinds[0];
    const label = kind && (copy.kinds[kind.slug] ?? kind.label.toLowerCase());
    const minutes = post.data.read_time && `${post.data.read_time} min`;
    return {
      id: post.id,
      path: `/writing/${post.id}`,
      title: post.data.title,
      meta: [label, minutes].filter(Boolean).join(" · "),
      minutes: post.data.read_time,
      excerpt: post.data.excerpt,
      lead: copy.leads[post.id] ?? post.data.excerpt,
      published: post.data.publishedAt,
      content: post.data.content,
    };
  });
  const thesis = entries.find((post) => post.id === THESIS);
  // What a list of texts shows: the essays, and the thesis at the end.
  const texts = essays.map(({ path, title, meta, lead }) => {
    return { path, title, meta, lead };
  });
  if (thesis)
    texts.push({
      path: `/${THESIS}`,
      title: thesis.data.title,
      meta: about.kind,
      lead: about.description,
    });
  return { essays, thesis, texts };
}
