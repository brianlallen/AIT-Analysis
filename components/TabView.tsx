"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MobilePageMenu } from "@/components/MobilePageMenu";
import { SiteNav } from "@/components/SiteNav";
import { revealScrollbar } from "@/lib/scrollReveal";
import { scrollActivePanel, scrollToCurrentHash } from "@/lib/scrollToHash";
import type { SiteNavId } from "@/lib/siteNav";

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

type TabViewProps = {
  current: SiteNavId;
  header: ReactNode;
  tabs: TabItem[];
  label: string;
  mainClassName?: string;
};

export function TabView({ current, header, tabs, label, mainClassName }: TabViewProps) {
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
    document.querySelector<HTMLElement>(".site-nav-sub a[aria-current='page']")?.scrollIntoView({ block: "nearest" });
  }, [current]);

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
    <div className="site-shell">
      <div className="tab-bar-wrap">
        {tabs.length > 1 ? (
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
        ) : null}
        <MobilePageMenu current={current} />
      </div>
      <aside
        className="site-sidebar"
        tabIndex={0}
        aria-label="Sidebar"
        onScroll={(event) => revealScrollbar(event.currentTarget)}
      >
        <SiteNav current={current} />
      </aside>
      <div className="site-main">
        {header}
        <main className={mainClassName}>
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
        </main>
      </div>
    </div>
  );
}
