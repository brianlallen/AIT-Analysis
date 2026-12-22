export const PLATFORM_ORDER = [
  { id: "handshake", label: "Handshake", names: ["Handshake (Handshake AI)", "Handshake AI", "Handshake"] },
  { id: "afterquery", label: "AfterQuery", names: ["AfterQuery"] },
  { id: "mercor", label: "Mercor", names: ["Mercor"] },
  { id: "surge", label: "Surge AI", names: ["Surge AI (DataAnnotation.tech)", "Surge AI (DataAnnotation)", "Surge AI"] },
  { id: "scale", label: "Scale AI", names: ["Scale AI (Outlier, Remotasks)", "Scale AI"] },
  { id: "snorkel", label: "Snorkel AI", names: ["Snorkel AI"] },
  { id: "micro1", label: "micro1", names: ["micro1"] },
  { id: "opentrain", label: "OpenTrain AI", names: ["OpenTrain AI"] },
  { id: "bespoke-labs", label: "Bespoke Labs", names: ["Bespoke Labs"] },
  { id: "deccan-ai", label: "Deccan AI", names: ["Deccan AI (Deccan AI Experts, formerly Soul AI)", "Deccan AI"] },
  { id: "arcfront", label: "Arcfront", names: ["Arcfront (Pareto AI team joined Dec 2026)", "Arcfront"] },
  { id: "datacurve", label: "Datacurve", names: ["Datacurve"] },
  { id: "hive", label: "Hive", names: ["Hive (now Deploy)", "Hive"] },
  { id: "humansignal", label: "HumanSignal", names: ["HumanSignal (Label Studio)", "HumanSignal"] },
  { id: "labelbox", label: "Labelbox", names: ["Labelbox (Alignerr)", "Labelbox"] },
  { id: "mechanize", label: "Mechanize", names: ["Mechanize"] },
  { id: "patronus", label: "Patronus AI", names: ["Patronus AI"] },
  { id: "proximal", label: "Proximal", names: ["Proximal"] },
  { id: "sama", label: "Sama", names: ["Sama (formerly Samasource)", "Sama"] },
  { id: "superannotate", label: "SuperAnnotate", names: ["SuperAnnotate"] },
  { id: "taste-labs", label: "Taste Labs", names: ["Taste Labs"] },
  { id: "turing", label: "Turing", names: ["Turing"] },
  { id: "uber-ai-solutions", label: "Uber AI Solutions", names: ["Uber AI Solutions"] },
  { id: "datasaur", label: "Datasaur", names: ["Datasaur"] },
  { id: "imerit", label: "iMerit", names: ["iMerit"] },
  { id: "deepen-ai", label: "Deepen AI", names: ["Deepen AI"] },
  { id: "collinear", label: "Collinear AI", names: ["Collinear AI"] },
  { id: "centaur-labs", label: "Centaur Labs", names: ["Centaur Labs (Centaur.ai)", "Centaur Labs"] },
  { id: "innodata", label: "Innodata", names: ["Innodata"] },
  { id: "cogito-tech", label: "Cogito Tech", names: ["Cogito Tech"] },
  { id: "fleet-ai", label: "Fleet AI", names: ["Fleet AI"] },
  { id: "invisible", label: "Invisible Technologies", names: ["Invisible Technologies"] },
  { id: "shaip", label: "Shaip", names: ["Shaip (part of Ubiquity)", "Shaip"] },
  { id: "alegion", label: "Alegion", names: ["Alegion"] },
  { id: "taskus", label: "TaskUs", names: ["TaskUs"] },
  { id: "defined-ai", label: "Defined.ai", names: ["Defined.ai"] },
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
