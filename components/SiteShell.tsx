import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";

type SiteShellProps = {
  current: "directory" | "comparison";
  children: ReactNode;
};

export function SiteShell({ current, children }: SiteShellProps) {
  return (
    <div className="site-shell">
      <aside className="site-sidebar">
        <SiteNav current={current} />
      </aside>
      <div className="site-main">{children}</div>
    </div>
  );
}
