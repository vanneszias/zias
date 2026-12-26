import { reading } from "../text";

// How far through a text, how long it still takes, and which chapter it is.
// Places are measured when the text changes size, never while scrolling, and
// the page is only touched when there is something else to show.
const prose = document.querySelector<HTMLElement>(".prose");
const progress = document.querySelector<HTMLElement>("[data-minutes]");
const links = [...document.querySelectorAll<HTMLAnchorElement>(".side a")];

if (prose && (progress || links.length)) {
  const headings = links.map((a) => document.getElementById(a.hash.slice(1)));
  const minutes = Number(progress?.dataset.minutes);
  let [top, height] = [0, 1];
  let places: number[] = [];
  let [shown, chapter] = ["", -1];

  const update = () => {
    if (progress) {
      const part = (scrollY + innerHeight * 0.5 - top) / height;
      progress.classList.toggle("on", scrollY > innerHeight * 0.3 && part < 1);
      const now = reading(part, minutes);
      const text = `${now.read}|${now.minutes}`;
      if (text !== shown) {
        const [read, left, time] = progress.children;
        read.textContent = now.read;
        left.textContent = now.left;
        time.textContent = String(now.minutes);
        shown = text;
      }
    }
    const at = places.findLastIndex(
      (place) => place < scrollY + innerHeight * 0.4,
    );
    if (at !== chapter) {
      links[chapter]?.removeAttribute("aria-current");
      links[at]?.setAttribute("aria-current", "location");
      chapter = at;
    }
  };
  const measure = () => {
    const box = prose.getBoundingClientRect();
    top = box.top + scrollY;
    height = box.height;
    places = headings.map((heading) =>
      heading ? heading.getBoundingClientRect().top + scrollY : Infinity,
    );
    update();
  };
  new ResizeObserver(measure).observe(prose);
  // Ten times a second is plenty for something that changes every few screens.
  let waiting = 0;
  const later = () => {
    if (waiting) return;
    waiting = window.setTimeout(() => {
      waiting = 0;
      update();
    }, 100);
  };
  addEventListener("scroll", later, { passive: true });
}

// A table that is too wide for a phone scrolls sideways, with the keyboard too.
for (const table of document.querySelectorAll<HTMLElement>(
  ".emdash-table-wrapper",
))
  table.tabIndex = 0;
