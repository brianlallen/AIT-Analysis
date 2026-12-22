"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SITE_NAV, siteNavLabel, type SiteNavId } from "@/lib/siteNav";

type MobilePageMenuProps = {
  current: SiteNavId;
};

export function MobilePageMenu({ current }: MobilePageMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentLabel = siteNavLabel(current);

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
        <div className="mobile-page-list" id={menuId} role="menu">
          {SITE_NAV.map((item) => (
            <div className="mobile-page-group" key={item.id}>
              <a
                href={item.href}
                role="menuitem"
                aria-current={item.id === current ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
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
          ))}
        </div>
      ) : null}
    </div>
  );
}
