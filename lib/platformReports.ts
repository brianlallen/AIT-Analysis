import { comparisonContent } from "@/lib/comparisonContent";

export const PLATFORM_REPORTS = [
  {
    id: "handshake",
    label: "Handshake",
    href: "/platforms/handshake",
    title: "Handshake (Handshake AI)",
    glancePlatform: "Handshake (Handshake AI)",
    strategicPlatform: "Handshake AI",
    referenceNumbers: ["1", "2", "3", "4", "5", "6", "7"],
  },
  {
    id: "mercor",
    label: "Mercor",
    href: "/platforms/mercor",
    title: "Mercor",
    glancePlatform: "Mercor",
    strategicPlatform: "Mercor",
    referenceNumbers: ["8", "9", "10"],
  },
  {
    id: "afterquery",
    label: "AfterQuery",
    href: "/platforms/afterquery",
    title: "AfterQuery",
    glancePlatform: "AfterQuery",
    strategicPlatform: "AfterQuery",
    referenceNumbers: ["11", "12", "13", "14", "15"],
  },
  {
    id: "scale",
    label: "Scale AI",
    href: "/platforms/scale",
    title: "Scale AI (Outlier, Remotasks)",
    glancePlatform: "Scale AI (Outlier, Remotasks)",
    strategicPlatform: "Scale AI",
    referenceNumbers: ["16", "17", "18", "19", "20"],
  },
  {
    id: "surge",
    label: "Surge AI",
    href: "/platforms/surge",
    title: "Surge AI (DataAnnotation)",
    glancePlatform: "Surge AI (DataAnnotation)",
    strategicPlatform: "Surge AI",
    referenceNumbers: ["21", "22", "23", "24"],
  },
] as const;

export type PlatformId = (typeof PLATFORM_REPORTS)[number]["id"];

export function isPlatformId(value: string): value is PlatformId {
  return PLATFORM_REPORTS.some((platform) => platform.id === value);
}

export function getPlatformReport(id: string) {
  const report = PLATFORM_REPORTS.find((platform) => platform.id === id);
  if (!report) return null;

  const profile = comparisonContent.platforms.find((platform) => platform.id === report.id);
  const glance = comparisonContent.glance.find((row) => row.platform === report.glancePlatform);
  const strategic = comparisonContent.strategic.rows.find((row) => row.platform === report.strategicPlatform);
  const references = comparisonContent.references
    .filter((row) => (report.referenceNumbers as readonly string[]).includes(row.number))
    .map((row, index) => ({ ...row, number: String(index + 1) }));

  if (!profile || !glance || !strategic) return null;

  return { report, profile, glance, strategic, references };
}
