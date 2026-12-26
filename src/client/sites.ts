// The names beside the homepage film: the site that is up is lit, and pointing
// at a name turns the film to it. Every site takes an equal part of the film,
// and lies still around the start of its part (films/sets/home.js).
const film = document.querySelector<HTMLVideoElement>(".stage video");
const sites = [...document.querySelectorAll<HTMLAnchorElement>(".sites a")];
/** How long before the start of its part a site has settled, in seconds. */
const settled = 0.7;

if (film && sites.length) {
  film.addEventListener("timeupdate", () => {
    const at = Math.round((film.currentTime / film.duration) * sites.length);
    sites.forEach((site, i) => {
      site.classList.toggle("up", i === at % sites.length);
    });
  });
  for (const [i, site] of sites.entries())
    site.addEventListener("pointerenter", ({ pointerType }) => {
      if (pointerType !== "mouse" || !film.duration || film.paused) return;
      if (site.classList.contains("up")) return;
      const start = (film.duration / sites.length) * i;
      film.currentTime = i ? start - settled : 0;
    });
}
