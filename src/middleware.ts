import { defineMiddleware } from "astro:middleware";
import { split } from "./copy";

/**
 * English lives under /en. Every page is one file that can speak both
 * languages, so the prefix is taken off here and remembered for the page.
 * A page that hands over to the 404 comes through here a second time,
 * without the prefix, so English is never switched back off.
 */
export const onRequest = defineMiddleware(({ url, locals }, next) => {
  const { lang, path } = split(url.pathname);
  if (lang === "nl") {
    locals.lang ??= lang;
    return next();
  }
  locals.lang = lang;
  return next(new URL(path + url.search, url));
});
