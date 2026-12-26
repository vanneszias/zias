# Films

Each project on the site opens with a short film, and the homepage has one of its own (`sets/home.js`). A film is a Three.js set that is rendered frame by frame in headless Chromium and handed to ffmpeg, so it looks the same on every run and can be changed like any other code.

```
engine.js   camera, light, phones, prints and the sampling behind blur and soft shadows
sets/       one file per film, and phones.js for the stills with phones
render.mjs  renders a set to out/<set>.mkv, or single moments to png
encode.sh   makes the files the site serves: three sizes, in AV1 and in HEVC
stills.mjs  makes the posters, the homepage stills, the pictures between the chapters
            and the clips of SMOG
capture-parts.mjs  takes the live sites apart for the homepage film
in/         captures of the clients' sites and their photos (not in git)
out/        renders (not in git)
```

You need ffmpeg with `libsvtav1` and `libx264`, and the Chromium of Playwright (`bunx playwright install chromium`).

## Changing a film

```bash
bun run film smog --at 0,4,9 --samples 32   # look at a few moments first
bun run film smog                           # the whole film, a few minutes
bash films/encode.sh smog
bun run pictures smog                       # its posters and pictures
```

`stills.mjs` renders the moments it needs itself. Only the posters come from the finished film. `phones:<scene>` renders one scene of `sets/phones.js`, for example `bun run film phones:atelier-form --at 0`.

A film should loop: its last frame runs into its first. A sharp screen gets 2880 pixels, another one 1920, and a phone the middle of the picture. `bun run test` keeps an eye on what the files weigh.

## Captures

`in/` holds what the sets show: screens of the live sites at 390 pixels wide and three to five times the pixels (`p-<name>.png`, `st-find.png`, `ic-cal.png`), the four blocks of each Atelier 4 city (`atelier/`), photos from the Ichtus and Stay Close sites (`ichtus/`, `stay/`) and frames of the SMOG clips at their largest size, 1080 high (`signs/`). `node films/capture-parts.mjs` fills `parts/`: every heading, photo and button of the four sites, alone on a transparent background. Each set names the files it loads. Only use what the client already shows publicly.
