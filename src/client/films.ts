// Plays each film while it is in view. A film is fetched whole and played from
// memory: Safari only streams from servers that send files in parts, and the
// static files of this site come in one piece.

const still = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 800px)");
const saving = (navigator as { connection?: { saveData?: boolean } }).connection
  ?.saveData;

for (const button of document.querySelectorAll<HTMLButtonElement>(".playing")) {
  const video = button.parentElement?.querySelector("video");
  if (!video) continue;
  let wanted = !still.matches && !saving;
  let near = false;
  let loading: Promise<void> | undefined;

  const load = () => {
    loading ??= (async () => {
      const files = JSON.parse(video.dataset.files ?? "{}");
      const av1 = video.canPlayType('video/mp4; codecs="av01.0.12M.10"');
      const sharp = innerWidth * devicePixelRatio > 2000;
      const size = phone.matches ? "phone" : sharp ? "wide" : "desk";
      const file = await fetch(
        files[`${size}.${av1 === "probably" ? "av1" : "hevc"}`],
      );
      if (!file.ok) throw new Error(`Film: ${file.status}`);
      video.src = URL.createObjectURL(await file.blob());
    })().catch(() => {
      // Without the film the first frame stays. A press tries again.
      loading = undefined;
    });
    return loading;
  };
  const label = () => {
    const { play = "", pause = "" } = button.dataset;
    button.setAttribute("aria-label", wanted ? pause : play);
    button.classList.toggle("stopped", !wanted);
  };
  const update = async () => {
    label();
    if (!wanted || !near) return video.pause();
    await load();
    if (wanted && near && video.src) await video.play().catch(() => {});
  };

  video.addEventListener("playing", () => video.classList.add("on"));
  button.addEventListener("click", () => {
    wanted = !wanted;
    update();
  });
  still.addEventListener("change", () => {
    if (still.matches) wanted = false;
    update();
  });
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && wanted) load();
    },
    { rootMargin: "60% 0px" },
  ).observe(video);
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      update();
    },
    { threshold: 0.25 },
  ).observe(video);
  button.hidden = false;
}
