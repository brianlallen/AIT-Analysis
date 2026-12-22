"use client";

import { useEffect, useId, useRef, useState } from "react";

type MobilePageMenuProps = {
  current: "directory" | "comparison";
};

const PAGES = [
  { id: "directory", href: "/", label: "US platforms directory" },
  { id: "comparison", href: "/comparison", label: "Five-platform comparison" },
] as const;

export function MobilePageMenu({ current }: MobilePageMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentLabel = PAGES.find((page) => page.id === current)?.label ?? "Pages";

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
          {PAGES.map((page) => (
            <a
              key={page.id}
              href={page.href}
              role="menuitem"
              aria-current={page.id === current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {page.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
