import { bindings, defineConfig, triggers } from "cf/config";

// One Worker serves the site and the CMS. A Preview (every branch except
// master) gets a database, a bucket and sessions of its own, so a pull request
// never reads or writes what is live.
export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "zias-site",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    domains: ["zias.be", "www.zias.be"],
    previewUrls: true,
    observability: { enabled: true },
    // The CMS does its upkeep, and publishes what was scheduled, every minute.
    // Cloudflare refuses a Preview that has a schedule.
    triggers: isPreview ? [] : [triggers.scheduled({ schedule: "* * * * *" })],
    env: {
      DB: bindings.d1(
        isPreview
          ? {
              name: "zias-site-preview",
              id: "7ff001f0-b1f9-45f5-911c-7f542212703e",
            }
          : { name: "zias-site", id: "67557cd0-1c4b-4896-af27-2344d73c1b01" },
      ),
      MEDIA: bindings.r2({
        name: isPreview ? "zias-media-preview" : "zias-media",
      }),
      // The contact form. It can only write to this one address, and a visitor
      // can send five messages a minute.
      EMAIL: bindings.sendEmail({ destinationAddress: "hello@zias.be" }),
      LETTERS: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 5, period: 60 },
      }),
      // Sign-in sessions of the CMS.
      SESSION: bindings.kv({
        id: isPreview
          ? "6f01eefb49ac4901b6ffe5e3c902c88d"
          : "816dd9dae3c842e087f06b688dbbeeb4",
      }),
    },
  },
}));
