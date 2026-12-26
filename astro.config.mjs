import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { imagetools } from "vite-imagetools";

export default defineConfig({
  site: "https://zias.be",
  output: "server",
  // A few kilobytes per page. Inside the page they never hold up the first paint.
  build: { inlineStylesheets: "always" },
  // Pictures are served as they are, so the Worker needs no Images binding.
  adapter: cloudflare({ imageService: "passthrough" }),

  // Addresses of the previous site, so old links keep landing somewhere.
  redirects: {
    "/home": "/",
    "/journal": "/writing",
    "/thesis/[...page]": "/thesis",
    "/work/zias": "/",
  },
  integrations: [
    // The CMS admin is a React app.
    react(),
    emdash({
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
    }),
  ],
  devToolbar: { enabled: false },
  // Cuts every picture to the sizes and formats asked for in src/pictures.ts.
  vite: { plugins: [imagetools()] },
});
