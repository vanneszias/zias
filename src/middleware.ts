import { defineMiddleware } from "astro:middleware";

/**
 * English lives under /en. Every page is one file that can speak both
 * languages, so the prefix is taken off here and remembered for the page.
 * A page that hands over to the 404 comes through here a second time,
 * without the prefix, so English is never switched back off.
 */
export const onRequest = defineMiddleware((context, next) => {
  const english = context.url.pathname.match(/^\/en(\/.*)?$/);
  context.locals.en ||= english !== null;
  if (!english) return next();
  return next(new URL((english[1] || "/") + context.url.search, context.url));
});
