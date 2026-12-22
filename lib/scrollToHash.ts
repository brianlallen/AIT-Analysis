export function stickyTabOffset() {
  const tabBar = document.querySelector<HTMLElement>(".tab-bar");
  if (!tabBar) return 16;
  const wrap = tabBar.closest<HTMLElement>(".tab-bar-wrap") ?? tabBar;
  const stickyTop = Number.parseFloat(getComputedStyle(wrap).top) || 0;
  const padTop = wrap === tabBar ? 0 : Number.parseFloat(getComputedStyle(wrap).paddingTop) || 0;
  return stickyTop + padTop + tabBar.getBoundingClientRect().height + 16;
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
