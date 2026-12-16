# zias

The site at [zias.be](https://zias.be): one [Astro](https://astro.build) project with the [EmDash](https://github.com/emdash-cms/emdash) CMS inside it, server-rendered on Cloudflare Workers. Content sits in a D1 database, uploaded media in an R2 bucket.

## Layout

```
src/
  pages/        the routes: homepage, thesis, case studies, privacy and colophon, 404, RSS
  components/   the page shell, the reading tools, an essay, a figure
  styles/       layout.css (grid, type, colour) and motion.css (scroll-driven motion)
  work/         one folder per case study: study.ts and its pictures
  fonts/        Jost and Standard, with their licences
  copy.ts       every word of the interface, in Dutch and English
  writing.ts    loads the essays and the thesis from the CMS
  middleware.ts takes /en off the address and remembers the language
seed/           the CMS schema and starter content for a fresh database
brand/          voice, colour and typography guides
public/         og.png, the picture shown when a link is shared
cloudflare.config.ts   the Worker: name, domains, database, bucket, sessions
```

## Where the content lives

| What                     | Where                                             |
| ------------------------ | ------------------------------------------------- |
| Essays and the thesis    | The CMS, collection `posts`. The thesis is the post with slug `thesis`. |
| Interface text, privacy, colophon | `src/copy.ts`                            |
| Case studies             | `src/work/<slug>/study.ts`, pictures next to it   |

The order in `src/work/index.ts` controls the homepage, menu and next-project links. Each study has a short introduction, credits and illustrated chapters in Dutch and English. When the thesis is published, it follows the case studies in Work. The other posts appear in full on the homepage and in the RSS feed by excerpt.

Dutch is served at `/…` and English at `/en/…`. Every page is one file that speaks both.

## Getting started

You need [Bun](https://bun.sh) (the version pinned in `package.json`) and Node 22.18 or later.

```bash
bun install
bun run dev
```

The site runs at <http://localhost:4401> and the CMS admin at `/_emdash/admin`. On a fresh database the first visit to the admin runs the setup and registers a passkey. The schema from `seed/seed.json` is applied on the first request, the starter posts once the setup is done. Local state is kept in `.cloudflare/` and `.emdash/`, both git-ignored.

## Commands

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `bun run dev`     | Start the site in development mode on port 4401     |
| `bun run build`   | Build for Cloudflare into `.cloudflare/output`      |
| `bun run preview` | Serve the production build locally                  |
| `bun run check`   | Type-check, then format and lint with Biome (writes fixes) |
| `bun run deploy`  | Build and deploy by hand                            |

## Deployment

The site deploys through [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), Cloudflare's Git integration with GitHub. There is no GitHub Actions workflow. The Worker itself is described in `cloudflare.config.ts`; the build settings live in the Cloudflare dashboard, under the Worker `zias-site` > Settings > Build:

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

## Old addresses

The previous site had `/journal`, `/journal/<slug>` and `/thesis/<n>`. They redirect to the homepage chapter or the thesis page (`astro.config.mjs` and `src/pages/journal/[slug].ts`).
