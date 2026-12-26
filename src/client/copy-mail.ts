import { resolve } from "./resolve";

// Copying the address confirms itself.
const button = document.querySelector<HTMLButtonElement>("[data-copied]");
const status = document.querySelector<HTMLElement>("[data-status]");
if (button && status) {
  const label = button.textContent ?? "";
  const copied = button.dataset.copied ?? "";
  let timer = 0;
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.value);
    resolve(button, copied);
    status.textContent = copied;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      resolve(button, label);
      status.textContent = "";
    }, 2000);
  });
}
