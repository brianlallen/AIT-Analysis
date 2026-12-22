export const PLATFORM_ORDER = [
  { id: "handshake", label: "Handshake", names: ["Handshake (Handshake AI)", "Handshake AI", "Handshake"] },
  { id: "afterquery", label: "AfterQuery", names: ["AfterQuery"] },
  { id: "mercor", label: "Mercor", names: ["Mercor"] },
  { id: "surge", label: "Surge AI", names: ["Surge AI (DataAnnotation.tech)", "Surge AI (DataAnnotation)", "Surge AI"] },
  { id: "scale", label: "Scale AI", names: ["Scale AI (Outlier, Remotasks)", "Scale AI"] },
  { id: "snorkel", label: "Snorkel AI", names: ["Snorkel AI"] },
  { id: "micro1", label: "micro1", names: ["micro1"] },
  { id: "opentrain", label: "OpenTrain AI", names: ["OpenTrain AI"] },
  { id: "alegion", label: "Alegion", names: ["Alegion"] },
  { id: "arcfront", label: "Arcfront", names: ["Arcfront (Pareto AI team joined Dec 2026)", "Arcfront"] },
  { id: "bespoke-labs", label: "Bespoke Labs", names: ["Bespoke Labs"] },
  { id: "centaur-labs", label: "Centaur Labs", names: ["Centaur Labs (Centaur.ai)", "Centaur Labs"] },
  { id: "cogito-tech", label: "Cogito Tech", names: ["Cogito Tech"] },
  { id: "collinear", label: "Collinear AI", names: ["Collinear AI"] },
  { id: "datacurve", label: "Datacurve", names: ["Datacurve"] },
  { id: "datasaur", label: "Datasaur", names: ["Datasaur"] },
  { id: "deccan-ai", label: "Deccan AI", names: ["Deccan AI (Deccan AI Experts, formerly Soul AI)", "Deccan AI"] },
  { id: "deepen-ai", label: "Deepen AI", names: ["Deepen AI"] },
  { id: "defined-ai", label: "Defined.ai", names: ["Defined.ai"] },
  { id: "fleet-ai", label: "Fleet AI", names: ["Fleet AI"] },
  { id: "hive", label: "Hive", names: ["Hive (now Deploy)", "Hive"] },
  { id: "humansignal", label: "HumanSignal", names: ["HumanSignal (Label Studio)", "HumanSignal"] },
  { id: "imerit", label: "iMerit", names: ["iMerit"] },
  { id: "innodata", label: "Innodata", names: ["Innodata"] },
  { id: "invisible", label: "Invisible Technologies", names: ["Invisible Technologies"] },
  { id: "labelbox", label: "Labelbox", names: ["Labelbox (Alignerr)", "Labelbox"] },
  { id: "mechanize", label: "Mechanize", names: ["Mechanize"] },
  { id: "patronus", label: "Patronus AI", names: ["Patronus AI"] },
  { id: "proximal", label: "Proximal", names: ["Proximal"] },
  { id: "sama", label: "Sama", names: ["Sama (formerly Samasource)", "Sama"] },
  { id: "shaip", label: "Shaip", names: ["Shaip (part of Ubiquity)", "Shaip"] },
  { id: "superannotate", label: "SuperAnnotate", names: ["SuperAnnotate"] },
  { id: "taste-labs", label: "Taste Labs", names: ["Taste Labs"] },
  { id: "taskus", label: "TaskUs", names: ["TaskUs"] },
  { id: "turing", label: "Turing", names: ["Turing"] },
  { id: "uber-ai-solutions", label: "Uber AI Solutions", names: ["Uber AI Solutions"] },
] as const;

export const FOCUS_PLATFORMS: Set<string> = new Set([
  "handshake", "afterquery", "mercor", "surge", "scale", "snorkel",
]);

export type PlatformId = (typeof PLATFORM_ORDER)[number]["id"];

export function platformHref(id: PlatformId) {
  return `/platforms/${id}`;
}

export function platformNeighbors(id: string) {
  const index = PLATFORM_ORDER.findIndex((platform) => platform.id === id);
  if (index < 0) return null;
  return {
    index: index + 1,
    total: PLATFORM_ORDER.length,
    previous: index > 0 ? PLATFORM_ORDER[index - 1] : null,
    next: index < PLATFORM_ORDER.length - 1 ? PLATFORM_ORDER[index + 1] : null,
  };
}
