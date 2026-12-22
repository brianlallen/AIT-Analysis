export type SiteNavId = "directory" | "comparison";

export type SiteNavSubtab = {
  label: string;
  href: string;
};

export type SiteNavItem = {
  id: SiteNavId;
  label: string;
  href: string;
  children?: SiteNavSubtab[];
};

export const SITE_NAV: SiteNavItem[] = [
  {
    id: "directory",
    label: "All platforms - US",
    href: "/",
    children: [],
  },
  {
    id: "comparison",
    label: "Five-platform comparison",
    href: "/comparison",
  },
];

export function siteNavLabel(current: SiteNavId) {
  return SITE_NAV.find((item) => item.id === current)?.label ?? "Pages";
}
