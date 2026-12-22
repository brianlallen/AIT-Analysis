import { PLATFORM_REPORTS, type PlatformId } from "@/lib/platformReports";

export type SiteNavId = "directory" | "comparison" | PlatformId;

export type SiteNavSubtab = {
  id: PlatformId;
  label: string;
  href: string;
};

export type SiteNavItem = {
  id: "directory" | "comparison";
  label: string;
  href: string;
  children?: SiteNavSubtab[];
};

export const SITE_NAV: SiteNavItem[] = [
  {
    id: "directory",
    label: "All platforms - US",
    href: "/",
    children: PLATFORM_REPORTS.map((platform) => ({
      id: platform.id,
      label: platform.label,
      href: platform.href,
    })),
  },
  {
    id: "comparison",
    label: "Five-platform comparison",
    href: "/comparison",
  },
];

export function siteNavLabel(current: SiteNavId) {
  for (const item of SITE_NAV) {
    if (item.id === current) return item.label;
    const child = item.children?.find((entry) => entry.id === current);
    if (child) return child.label;
  }
  return "Pages";
}

export function isDirectorySection(current: SiteNavId) {
  return current === "directory" || PLATFORM_REPORTS.some((platform) => platform.id === current);
}
