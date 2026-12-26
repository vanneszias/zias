// On the way to a project, its picture and its name travel along.
let pressed: HTMLElement | null = null;
document.addEventListener("click", ({ target }) => {
  pressed = (target as Element).closest<HTMLElement>("a[data-slug]");
});
window.addEventListener("pageswap", ({ activation, viewTransition }) => {
  const to = activation?.entry.url;
  if (!viewTransition || !to) return;
  const slug = new URL(to).pathname.split("/work/")[1];
  // More than one link can lead to a project: the one that was pressed counts.
  const link =
    pressed?.dataset.slug === slug
      ? pressed
      : document.querySelector(`.work a[data-slug="${slug}"]`);
  const carry = (selector: string, name: string, kind: string) => {
    const element = link?.querySelector<HTMLElement>(selector);
    element?.style.setProperty("view-transition-name", name);
    element?.style.setProperty("view-transition-class", kind);
  };
  // This page already uses the names for the project it is about.
  for (const own of document.querySelectorAll<HTMLElement>(
    ".cover .panel, .head h1",
  ))
    own.style.setProperty("view-transition-name", "none");
  carry(".panel", slug, "picture");
  carry("h2, .title", `${slug}-name`, "name");
});
