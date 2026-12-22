import { PLATFORM_ORDER, platformHref, type PlatformId } from "@/lib/platformCatalog";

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
    children: PLATFORM_ORDER.map((platform) => ({
      id: platform.id,
      label: platform.label,
      href: platformHref(platform.id),
    })),
  },
  {
    id: "comparison",
    label: "Strategic Comparison-Focus",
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
  return current === "directory" || PLATFORM_ORDER.some((platform) => platform.id === current);
}
