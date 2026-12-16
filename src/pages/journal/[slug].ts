import type { APIRoute } from "astro";
import { link } from "../../copy";

// The previous site gave every text a page of its own. They are chapters of
// the homepage now, so an old link lands on the right chapter. Only the
// thesis kept a page.
export const GET: APIRoute = ({ url, locals, redirect }) => {
  const slug = url.pathname.split("/").at(-1);
  const to = slug === "thesis" ? ["/thesis"] : ["", `#${slug}`];
  return redirect(link(locals.en, ...to), 301);
};
