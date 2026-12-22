"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "ait-platform-nav-expanded";

export function usePlatformNavExpanded() {
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === "0") setExpanded(false);
    if (stored === "1") setExpanded(true);
  }, []);

  function toggle() {
    setExpanded((value) => {
      const next = !value;
      sessionStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  }

  return { expanded, toggle };
}
