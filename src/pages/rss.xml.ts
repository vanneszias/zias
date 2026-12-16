import type { APIRoute } from "astro";
import { words } from "../copy";
import { loadWriting } from "../writing";

const xml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c] ?? c,
  );

/** The essays as a feed. Each one is read on the homepage, so that is where its link leads. */
export const GET: APIRoute = async ({ site, url }) => {
  const home = new URL("/", site ?? url).href;
  const { essays } = await loadWriting(true);
  const items = essays.map((essay) => {
    const link = `${home}#${essay.id}`;
    return `    <item>
      <title>${xml(essay.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>${
        essay.published
          ? `\n      <pubDate>${essay.published.toUTCString()}</pubDate>`
          : ""
      }
      <description>${xml(essay.excerpt ?? "")}</description>
    </item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>zias</title>
    <link>${home}</link>
    <description>${xml(words(true).meta.description)}</description>
    <atom:link href="${home}rss.xml" rel="self" type="application/rss+xml"/>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
