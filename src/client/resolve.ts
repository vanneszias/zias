/*
 * One way for text to change: a narrow edge of plain characters travels
 * through the line, with the new words behind it and the old ones ahead.
 * Only used where a text really turns into another one: a language, a label,
 * a confirmation.
 */
const edge = "/-";
const pace = 18;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const running = new WeakMap<HTMLElement, number>();

/** The text as the page breaks it, line by line. */
function lines(element: HTMLElement, text: string) {
  element.textContent = text;
  const range = document.createRange();
  const found: string[] = [];
  let bottom = 0;
  [...text].forEach((letter, i) => {
    range.setStart(element.firstChild as Text, i);
    range.setEnd(element.firstChild as Text, i + 1);
    const box = range.getBoundingClientRect();
    if (!found.length || box.top > bottom - box.height / 2) {
      found.push("");
      bottom = box.bottom;
    }
    found[found.length - 1] += letter;
  });
  return found.map((line) => line.trimEnd());
}

export function resolve(
  element: HTMLElement,
  to: string,
  from = element.dataset.text ?? element.textContent ?? "",
) {
  cancelAnimationFrame(running.get(element) ?? 0);
  element.dataset.text = to;
  if (still.matches || from === to || !from) {
    element.textContent = to;
    return;
  }
  const before = lines(element, from);
  const rows = lines(element, to).map((after, i) => {
    const row = document.createElement("span");
    row.className = "row";
    row.ariaHidden = "true";
    return { row, after, before: before[i] ?? "" };
  });
  const name = document.createElement("span");
  name.className = "unseen";
  name.textContent = to;
  element.replaceChildren(name, ...rows.map(({ row }) => row));

  const start = performance.now();
  function frame(now: number) {
    const at = Math.max(0, Math.floor((now - start) / pace));
    let done = true;
    for (const { row, after, before } of rows) {
      const length = Math.max(after.length, before.length);
      if (at < length) done = false;
      row.textContent =
        after.slice(0, at) +
        (at < length ? edge : "") +
        before.slice(at + edge.length);
    }
    if (done) element.textContent = to;
    else running.set(element, requestAnimationFrame(frame));
  }
  frame(start);
}
