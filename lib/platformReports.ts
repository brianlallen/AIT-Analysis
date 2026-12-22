import { comparisonContent } from "@/lib/comparisonContent";
import { PLATFORM_ORDER, platformHref, type PlatformId } from "@/lib/platformCatalog";
import published from "@/lib/reports-publish.json";

const EXISTING_REPORTS = [
  {
    id: "handshake",
    label: "Handshake",
    title: "Handshake (Handshake AI)",
    glancePlatform: "Handshake (Handshake AI)",
    strategicPlatform: "Handshake AI",
    referenceNumbers: ["1", "2", "3", "4", "5", "6", "7"],
  },
  {
    id: "mercor",
    label: "Mercor",
    title: "Mercor",
    glancePlatform: "Mercor",
    strategicPlatform: "Mercor",
    referenceNumbers: ["8", "9", "10"],
  },
  {
    id: "afterquery",
    label: "AfterQuery",
    title: "AfterQuery",
    glancePlatform: "AfterQuery",
    strategicPlatform: "AfterQuery",
    referenceNumbers: ["11", "12", "13", "14", "15"],
  },
  {
    id: "scale",
    label: "Scale AI",
    title: "Scale AI (Outlier, Remotasks)",
    glancePlatform: "Scale AI (Outlier, Remotasks)",
    strategicPlatform: "Scale AI",
    referenceNumbers: ["16", "17", "18", "19", "20"],
  },
  {
    id: "surge",
    label: "Surge AI",
    title: "Surge AI (DataAnnotation)",
    glancePlatform: "Surge AI (DataAnnotation)",
    strategicPlatform: "Surge AI",
    referenceNumbers: ["21", "22", "23", "24"],
  },
] as const;

export const PLATFORM_REPORTS = PLATFORM_ORDER.map((platform) => ({
  id: platform.id,
  label: platform.label,
  href: platformHref(platform.id),
}));

export type { PlatformId };

export function isPlatformId(value: string): value is PlatformId {
  return PLATFORM_ORDER.some((platform) => platform.id === value);
}

function existingReport(id: string) {
  const report = EXISTING_REPORTS.find((platform) => platform.id === id);
  if (!report) return null;
  const profile = comparisonContent.platforms.find((platform) => platform.id === report.id);
  const glance = comparisonContent.glance.find((row) => row.platform === report.glancePlatform);
  const strategic = comparisonContent.strategic.rows.find((row) => row.platform === report.strategicPlatform);
  const references = comparisonContent.references
    .filter((row) => (report.referenceNumbers as readonly string[]).includes(row.number))
    .map((row, index) => ({ ...row, number: String(index + 1) }));
  if (!profile || !glance || !strategic) return null;
  return {
    report: {
      id: report.id,
      label: report.label,
      title: report.title,
      subtitle: profile.strategy[0],
      meta: "Platform report · Researched December 21, 2026",
      footer: comparisonContent.footer,
    },
    profile,
    glance: {
      platform: glance.platform,
      sites: glance.sites,
      headquarters: glance.headquarters,
      ceo: glance.ceo,
      founded: glance.founded,
      employees: glance.employees,
    },
    strategic,
    references,
  };
}

function publishedReport(id: string) {
  const source = published.reports.find((report) => report.slug === id);
  const catalog = PLATFORM_ORDER.find((platform) => platform.id === id);
  if (!source || !catalog) return null;
  return {
    report: {
      id: catalog.id,
      label: catalog.label,
      title: source.page_title,
      subtitle: source.header.subtitle,
      meta: source.header.meta,
      footer: source.footer,
    },
    profile: {
      id: catalog.id,
      title: catalog.label,
      properties: source.profile.map((row) => ({
        label: row.label,
        parts: [{ type: "text" as const, value: row.value }],
      })),
      strategy: source.strategy.map((item) => item.text),
    },
    glance: {
      platform: source.at_a_glance.platform,
      sites: source.at_a_glance.sites.map((site) => ({ label: site.label, href: site.url })),
      headquarters: source.at_a_glance.hq,
      ceo: source.at_a_glance.ceo,
      founded: source.at_a_glance.founded,
      employees: source.at_a_glance.employees,
    },
    strategic: null,
    references: source.references.map((row) => ({
      number: String(row.n),
      title: row.title,
      source: row.source,
      date: row.date,
      href: row.url,
      label: row.url,
    })),
  };
}

export function getPlatformReport(id: string) {
  return existingReport(id) ?? publishedReport(id);
}
