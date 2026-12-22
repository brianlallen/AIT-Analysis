"use client";

import { useEffect, useId, useRef, useState } from "react";
import { isDirectorySection, SITE_NAV, siteNavLabel, type SiteNavId } from "@/lib/siteNav";
import { usePlatformNavExpanded } from "@/lib/platformNavCollapse";
import { revealScrollbar } from "@/lib/scrollReveal";

type MobilePageMenuProps = {
  current: SiteNavId;
};

export function MobilePageMenu({ current }: MobilePageMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentLabel = siteNavLabel(current);
  const { expanded, toggle, expand } = usePlatformNavExpanded();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLElement>("[aria-current='page']")?.scrollIntoView({ block: "nearest" });
  }, [open]);

  return (
    <div className="mobile-page-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="mobile-page-trigger"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="mobile-page-label">{currentLabel}</span>
        <span className="mobile-page-caret" aria-hidden="true" />
      </button>
      {open ? (
        <div
          className="mobile-page-list"
          id={menuId}
          role="menu"
          onScroll={(event) => revealScrollbar(event.currentTarget)}
        >
          {SITE_NAV.map((item) => (
            <div className="mobile-page-group" key={item.id}>
              <div
                className={[
                  "mobile-page-parent",
                  (item.children ?? []).length > 0 ? "has-toggle" : "",
                  item.id === current ? "is-current" : "",
                  item.id !== current && item.id === "directory" && isDirectorySection(current) ? "is-parent" : "",
                ].filter(Boolean).join(" ")}
              >
                <a
                  href={item.href}
                  role="menuitem"
                  aria-current={item.id === current ? "page" : undefined}
                  className={item.id !== current && item.id === "directory" && isDirectorySection(current) ? "is-parent" : undefined}
                  onClick={(event) => {
                    if ((item.children ?? []).length > 0 && !expanded) {
                      event.preventDefault();
                      expand();
                      return;
                    }
                    setOpen(false);
                  }}
                >
                  {item.label}
                </a>
                {(item.children ?? []).length > 0 ? (
                  <button
                    type="button"
                    className="site-nav-toggle"
                    aria-expanded={expanded}
                    aria-controls="mobile-nav-platforms"
                    aria-label={expanded ? "Collapse platform list" : "Expand platform list"}
                    onClick={toggle}
                  >
                    <span className="site-nav-chevron" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              {expanded && (item.children ?? []).length > 0 ? (
                <div id="mobile-nav-platforms">
                  {(item.children ?? []).map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      role="menuitem"
                      className="mobile-page-sub"
                      aria-current={child.id === current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
