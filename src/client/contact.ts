// The contact page without leaving it: the form goes to the page itself, and
// the conversation in its answer takes the place of this one.
const talk = document.querySelector<HTMLElement>(".talk");

/** A long message gets a smaller letter, and its field grows with it. */
function fit(field: HTMLTextAreaElement) {
  field.form?.classList.toggle("long", field.value.length > 120);
  if (CSS.supports("field-sizing", "content")) return;
  field.style.height = "auto";
  field.style.height = `${field.scrollHeight}px`;
}

function listen() {
  const form = talk?.querySelector("form");
  if (!talk || !form) return;
  const field = form.querySelector("textarea");
  if (field) {
    field.addEventListener("input", () => fit(field));
    fit(field);
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (!button || button.disabled) return;
    button.disabled = true;
    try {
      const answer = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
      });
      const page = new DOMParser().parseFromString(
        await answer.text(),
        "text/html",
      );
      const next = page.querySelector(".talk");
      if (!next) throw new Error("There is no conversation in the answer");
      const change = () => {
        talk.replaceChildren(...next.childNodes);
        listen();
        talk.querySelector<HTMLElement>(".answer")?.focus();
      };
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (still || !document.startViewTransition) change();
      else document.startViewTransition(change);
    } catch {
      const alert = form.querySelector("[role=alert]");
      if (alert) alert.textContent = talk.dataset.failed ?? "";
      button.disabled = false;
    }
  });
}
listen();
