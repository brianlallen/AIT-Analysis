export function revealScrollbar(element: HTMLElement, timeoutMs = 900) {
  element.classList.add("is-scrolling");
  const existing = element.dataset.scrollReveal;
  if (existing) window.clearTimeout(Number(existing));
  const timer = window.setTimeout(() => {
    element.classList.remove("is-scrolling");
    delete element.dataset.scrollReveal;
  }, timeoutMs);
  element.dataset.scrollReveal = String(timer);
}
