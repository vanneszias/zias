# zias

The site at [zias.be](https://zias.be): one [Astro](https://astro.build) project with the [EmDash](https://github.com/emdash-cms/emdash) CMS inside it, server-rendered on Cloudflare Workers. Content sits in a D1 database, uploaded media in an R2 bucket.

## Layout

```
src/
  pages/        the routes: homepage, case studies, texts, thesis, privacy and colophon, 404, RSS
  components/   the page shell and footer, a film, a picture, a text
  client/       what runs in the browser, one file per task
  styles/       tokens.css (colour, type sizes, spacing), base.css (every page) and one file per kind of page
  home/         the homepage film
  work/         one folder per case study: study.ts, its film, its pictures and maybe a Try.astro, a part to use
  archive/      the photos on the archive page, in rows
  foot/         the evening behind the footer, made from one photo by films/lights.mjs
  contact/      what the contact form checks and the email it sends, and the photo beside it
  fonts/        Standard, and Reenie Beanie for the notes in the archive, with their licences
  copy.ts       every word of the interface in Dutch and English, and the addresses of both
  pictures.ts   finds pictures and films by name, in every size the build makes
  text.ts       small functions for text: anchors, XML, reading progress
  writing.ts    loads the essays and the thesis from the CMS
  middleware.ts takes /en off the address and remembers the language
tests/          the site in a real browser, and what a visit costs
seed/           the CMS schema and starter content for a fresh database
films/          the sets and tools the films and pictures are made with
brand/          voice and design guides
public/         og.png, the picture shown when a link is shared
cloudflare.config.ts   the Worker: name, domains, database, bucket, sessions
```

## Where the content lives

| What                     | Where                                             |
| ------------------------ | ------------------------------------------------- |
| Essays and the thesis    | The CMS, collection `posts`. The thesis is the post with slug `thesis`. |
| Interface text, privacy, colophon | `src/copy.ts`                            |
| Case studies             | `src/work/<slug>/study.ts`, film and pictures next to it |
| Photos on the archive    | `src/archive/index.ts`, photos next to it                |

The order in `src/work/index.ts` controls the homepage and next-project links. A study names its pictures by file: `image: "table"` is `table.webp` beside it. Four names are fixed: `film` (the film and its first frame), `wide` and `tall` (the picture on the homepage) and `face` (the small one in the statement there). One large webp each is enough, the build makes every size in AVIF. A study can have a `Try.astro`: a small part of the project the reader can use on the page, with its texts in both languages. The study places it, as `beside: "try"` or as a block `{ kind: "try" }`. Anything it works out lives beside it in a file with a test (`smog/search.ts`). How the films are made is in [films/README.md](films/README.md). Every post has its own page under `/writing/<slug>`; the thesis lives at `/thesis`.

To add photos to the archive, run `node films/archive.mjs` on the originals (see the top of that file), then place them in a row in `src/archive/index.ts` with an alt text in both languages. A row holds one photo, or two that get the same height. None is cropped. A photo can get a `note`: a few words in white pencil with an arrow to something in it. Keep those rare.

Dutch is served at `/…` and English at `/en/…`. Every page is one file that speaks both, and reads the language from `Astro.locals.lang`.

## Getting started

You need [Bun](https://bun.sh) (the version pinned in `package.json`) and Node 22.18 or later.

```bash
bun install
bun run dev
```

The page tests need two browsers once: `bunx playwright install chromium webkit`.

The site runs at <http://localhost:4401> and the CMS admin at `/_emdash/admin`. On a fresh database the first visit to the admin runs the setup and registers a passkey. The schema from `seed/seed.json` is applied on the first request, the starter posts once the setup is done. Local state is kept in `.cloudflare/` and `.emdash/`, both git-ignored.

## Commands

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `bun run dev`     | Start the site in development mode on port 4401     |
| `bun run build`   | Build for Cloudflare into `.cloudflare/output`      |
| `bun run preview` | Serve the production build locally                  |
| `bun run check`   | Type-check, lint and check the formatting           |
| `bun run fix`     | Fix formatting and lint                             |
| `bun run test`    | Unit tests: addresses, texts, the search, and that every study is complete |
| `bun run test:pages` | Every page of the build in Chromium and on a WebKit phone |
| `bun run verify`  | All of the above plus a build. Run it before a push |
| `bun run measure` | What each page costs a visitor. Takes an address: `bun run measure https://zias.be` |
| `bun run film`    | Render a film (see `films/README.md`)               |
| `bun run pictures` | Make the pictures again, all or per project        |
| `bun run deploy`  | Build and deploy by hand                            |

## Deployment

The site deploys through [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), Cloudflare's Git integration with GitHub. GitHub Actions only checks (`.github/workflows/check.yml`, the same as `bun run verify`). The Worker itself is described in `cloudflare.config.ts`; the build settings live in the Cloudflare dashboard, under the Worker `zias-site` > Settings > Build:

| Setting         | Value                     |
| --------------- | ------------------------- |
| Root directory  | `/`                       |
| Build command   | (empty)                   |
| Deploy command  | `npx cf deploy`           |
| Preview command | `npx cf previews deploy`  |

- A push to `master` builds and deploys to `zias.be` and `www.zias.be`.
- Every other branch gets a Preview with its own URL on `workers.dev`.
- A Preview uses its own database, bucket and sessions (`zias-site-preview`, `zias-media-preview`), so a branch never reads or writes what is live.
- After an EmDash upgrade, pending database migrations run on the first request.

To check a deploy without uploading anything, run `npx cf deploy --dry-run`.

## The contact form

`/contact` sends what someone writes to `hello@zias.be` with [Cloudflare Email Service](https://developers.cloudflare.com/email-service/). Answering that email answers them. The site itself stores nothing. Locally nothing is really sent.

Set up once in the Cloudflare dashboard, under Compute > Email Service:

1. Email Sending > Onboard Domain: `zias.be`. This adds records on `cf-bounce.zias.be` and leaves the mail server alone.
2. Destination addresses: add `hello@zias.be` and confirm it from the email that arrives. Sending to a confirmed address is free.

Until then the page says that sending doesn't work and shows the address. A message that can't be sent is an error in the logs of the Worker.

## Old addresses

The previous site had `/journal`, `/journal/<slug>` and `/thesis/<n>`. They redirect to the text itself or the thesis (`astro.config.mjs` and `src/pages/journal/[slug].ts`).
