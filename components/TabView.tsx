"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { scrollActivePanel, scrollToCurrentHash } from "@/lib/scrollToHash";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

const HASH_ALIASES: Record<string, string> = {
  master: "all-us",
  noncal: "other-us",
  inactive: "notes",
  nonus: "notes",
  notes: "notes",
  "notes-list": "notes",
  handshake: "companies",
  mercor: "companies",
  afterquery: "companies",
  scale: "companies",
  surge: "companies",
  strategic: "strategy",
  changes: "strategy",
  caveats: "strategy",
};

function tabForHash(hash: string, ids: string[]) {
  const mapped = hash === "refs" ? (ids.includes("references") ? "references" : "notes") : (HASH_ALIASES[hash] ?? hash);
  return mapped && ids.includes(mapped) ? mapped : null;
}

export function TabView({ tabs, label }: { tabs: TabItem[]; label: string }) {
  const ids = useMemo(() => tabs.map((tab) => tab.id), [tabs]);
  const [active, setActive] = useState(ids[0]);
  const scrollMode = useRef<"hash" | "panel" | null>(null);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace("#", "");
      const mapped = tabForHash(hash, ids);
      if (!mapped) return;
      scrollMode.current = "hash";
      setActive(mapped);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToCurrentHash());
      });
      window.setTimeout(() => scrollToCurrentHash(), 80);
      window.setTimeout(() => scrollToCurrentHash(), 200);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [ids]);

  useEffect(() => {
    if (scrollMode.current !== "panel") return;
    scrollMode.current = null;
    requestAnimationFrame(() => scrollActivePanel());
  }, [active]);

  function select(id: string) {
    window.history.replaceState(null, "", `#${id}`);
    if (id === active) {
      scrollActivePanel();
      return;
    }
    scrollMode.current = "panel";
    setActive(id);
  }

  return (
    <div className="tab-shell">
      <div className="tab-bar" role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={active === tab.id ? "tab active" : "tab"}
            onClick={() => select(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
          className="tab-panel"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
