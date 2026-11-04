// Copy to the clipboard on click, with the shared "Copied" feedback: the
// `copied` class on `state` and the "copied" label for 2s, and "Copied"
// announced by the status element. Used by EmailCopy and the blog's code
// blocks (components.md#emailcopy, #postlayout). Callers check
// `navigator.clipboard` first and only show the button when it exists.
const RESET_MS = 2000;

interface Options {
  text: () => string;
  label: string;
  copiedLabel: string;
  status: HTMLElement;
  // The element that gets the `copied` class; the button by default
  state?: HTMLElement;
}

export function copyOnClick(button: HTMLButtonElement, options: Options): void {
  const { text, label, copiedLabel, status, state = button } = options;
  let timer: number | undefined;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text());
    } catch {
      return; // Permission denied: the text can still be selected
    }
    state.classList.add("copied");
    button.setAttribute("aria-label", copiedLabel);
    status.textContent = "Copied";
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      state.classList.remove("copied");
      button.setAttribute("aria-label", label);
      status.textContent = "";
    }, RESET_MS);
  });
}
