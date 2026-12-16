import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  site: "https://zias.be",
  output: "server",
  // Pictures are served as they are, so the Worker needs no Images binding.
  adapter: cloudflare({ imageService: "passthrough" }),
  image: { layout: "constrained", responsiveStyles: true },
  // Addresses of the previous site, so old links keep landing somewhere.
  redirects: {
    "/home": "/",
    "/journal": "/#teksten",
    "/thesis/[...page]": "/thesis",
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
});
