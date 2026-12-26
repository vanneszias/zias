import type { APIRoute } from "astro";
import { words } from "../copy";
import { xml } from "../text";
import { loadWriting } from "../writing";

/** The essays as a feed. They are written in English, so the links lead there. */
export const GET: APIRoute = async ({ site, url }) => {
  const home = new URL("/", site ?? url).href;
  const { essays } = await loadWriting("en");
  const items = essays.map((essay) => {
    const link = `${home}en${essay.path}`;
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
    <description>${xml(words("en").meta.description)}</description>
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
