import type { APIRoute } from "astro";
import { link } from "../../copy";

// Texts used to live under /journal.
export const GET: APIRoute = ({ url, locals, redirect }) => {
  const slug = url.pathname.split("/").at(-1);
  const path = slug === "thesis" ? "/thesis" : `/writing/${slug}`;
  return redirect(link(locals.lang, path), 301);
};
