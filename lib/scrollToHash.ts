export function stickyTabOffset() {
  const wrap = document.querySelector<HTMLElement>(".tab-bar-wrap");
  if (!wrap) return 16;
  return wrap.getBoundingClientRect().height + 16;
}

export function scrollElementBelowTabs(element: HTMLElement | null) {
  if (!element) return;
  const top = window.scrollY + element.getBoundingClientRect().top - stickyTabOffset();
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

export function scrollActivePanel() {
  scrollElementBelowTabs(document.querySelector<HTMLElement>(".tab-panel:not([hidden])"));
}

export function scrollToCurrentHash() {
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  const target = hash ? document.getElementById(hash) : null;
  if (target && !target.closest("[hidden]")) {
    scrollElementBelowTabs(target);
    return;
  }
  scrollActivePanel();
}
