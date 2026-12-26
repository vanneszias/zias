import { resolve } from "./resolve";

// A project's label gives way to its address.
const hovers = matchMedia("(hover: hover)").matches;
for (const project of document.querySelectorAll<HTMLElement>(".work a")) {
  const label = project.querySelector<HTMLElement>("[data-address]");
  if (!label) continue;
  const kind = label.textContent ?? "";
  const show = () => resolve(label, label.dataset.address ?? kind);
  const hide = () => resolve(label, kind);
  if (hovers) {
    project.addEventListener("mouseenter", show);
    project.addEventListener("mouseleave", hide);
  }
  project.addEventListener("focus", () => {
    if (project.matches(":focus-visible")) show();
  });
  project.addEventListener("blur", hide);
}
