"use client";

import { useEffect, useState } from "react";
import { ComparisonProfile } from "@/components/ComparisonProfile";
import type { RichPart } from "@/components/RichText";
import { scrollToCurrentHash } from "@/lib/scrollToHash";

type Profile = {
  id: string;
  title: string;
  properties: readonly {
    label: string;
    parts: readonly RichPart[];
  }[];
  strategy: readonly string[];
};

const SHORT_NAMES: Record<string, string> = {
  handshake: "Handshake",
  mercor: "Mercor",
  afterquery: "AfterQuery",
  scale: "Scale AI",
  surge: "Surge AI",
};

export function CompanySwitcher({ profiles }: { profiles: readonly Profile[] }) {
  const [active, setActive] = useState(profiles[0]?.id ?? "");
  const profile = profiles.find((item) => item.id === active) ?? profiles[0];

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (profiles.some((item) => item.id === hash)) setActive(hash);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [profiles]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash !== active) return;
    const frame = requestAnimationFrame(() => scrollToCurrentHash());
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <div className="company-switcher">
      <div className="company-pills" role="tablist" aria-label="Company profiles">
        {profiles.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === profile.id}
            className={item.id === profile.id ? "company-pill active" : "company-pill"}
            onClick={() => setActive(item.id)}
          >
            {SHORT_NAMES[item.id] ?? item.title}
          </button>
        ))}
      </div>
      <ComparisonProfile profile={profile} />
    </div>
  );
}
