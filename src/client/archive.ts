// Opens a piece of the archive as large as the screen. The picture itself grows
// from its place in the row and goes back to it. Arrow keys,
// the buttons and a swipe go to the one before and after.
const viewer = document.querySelector<HTMLDialogElement>(".viewer");
const shown = viewer?.querySelector<HTMLElement>(".shown");

if (viewer && shown) {
  const pieces = [
    ...document.querySelectorAll<HTMLButtonElement>(".together button"),
  ];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const count = viewer.querySelector(".count");
  let at = 0;
  let from = 0;

  const show = (next: number) => {
    at = (next + pieces.length) % pieces.length;
    const picture = pieces[at].querySelector("picture")?.cloneNode(true);
    if (!(picture instanceof HTMLElement)) return;
    for (const source of picture.querySelectorAll("source"))
      source.sizes = "max(100vw, 100vh)";
    const image = picture.querySelector("img");
    if (image) image.loading = "eager";
    shown.replaceChildren(picture);
    if (count) count.textContent = `${at + 1} / ${pieces.length}`;
  };
  /** Changes the page while the picture moves between its two places. */
  const move = (change: () => void) => {
    if (still.matches || !document.startViewTransition) return change();
    const name = (on: boolean) => {
      const open = viewer.open ? shown : pieces[at];
      const image = open.querySelector("img");
      if (image) image.style.viewTransitionName = on ? "piece" : "";
    };
    name(true);
    const { finished } = document.startViewTransition(() => {
      name(false);
      change();
      name(true);
    });
    finished.finally(() => name(false));
  };
  const close = () =>
    move(() => {
      viewer.close();
      pieces[at].scrollIntoView({ block: "nearest", behavior: "instant" });
      pieces[at].focus({ preventScroll: true });
    });

  for (const [i, piece] of pieces.entries())
    piece.addEventListener("click", () => {
      at = i;
      move(() => {
        show(i);
        viewer.showModal();
      });
    });
  viewer.querySelector(".back")?.addEventListener("click", () => show(at - 1));
  viewer.querySelector(".on")?.addEventListener("click", () => show(at + 1));
  shown.addEventListener("touchstart", ({ touches }) => {
    from = touches.length === 1 ? touches[0].clientX : Number.NaN;
  });
  shown.addEventListener("touchend", ({ changedTouches }) => {
    const way = changedTouches[0].clientX - from;
    if (Math.abs(way) > 40) show(at - Math.sign(way));
  });
  viewer.querySelector(".close")?.addEventListener("click", close);
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  viewer.addEventListener("keydown", ({ key }) => {
    if (key === "ArrowLeft") show(at - 1);
    if (key === "ArrowRight") show(at + 1);
  });
}
