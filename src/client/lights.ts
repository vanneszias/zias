// The lights in the footer come on once, when it scrolls into view, and burn
// brighter around the pointer. Without this they are simply on.
const evening = document.querySelector<HTMLElement>(".evening");
const last = document.querySelector(".foot .mail");

if (evening && last) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    evening.dataset.off = "";
    const seen = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      delete evening.dataset.off;
      seen.disconnect();
    });
    seen.observe(last);
  }
  const foot = evening.parentElement;
  foot?.addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
    if (pointerType !== "mouse") return;
    const { left, top } = evening.getBoundingClientRect();
    evening.style.setProperty("--evening-x", `${clientX - left}px`);
    evening.style.setProperty("--evening-y", `${clientY - top}px`);
    evening.dataset.near = "";
  });
  foot?.addEventListener("pointerleave", () => delete evening.dataset.near);
}
