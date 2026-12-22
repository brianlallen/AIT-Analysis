import { PLATFORM_REPORTS } from "@/lib/platformReports";

const NAME_TO_HREF: Record<string, string> = {
  Handshake: "/platforms/handshake",
  "Handshake AI": "/platforms/handshake",
  "Handshake (Handshake AI)": "/platforms/handshake",
  Mercor: "/platforms/mercor",
  AfterQuery: "/platforms/afterquery",
  "Scale AI": "/platforms/scale",
  "Scale AI (Outlier, Remotasks)": "/platforms/scale",
  "Surge AI": "/platforms/surge",
  "Surge AI (DataAnnotation)": "/platforms/surge",
  "Surge AI (DataAnnotation.tech)": "/platforms/surge",
};

export function platformHrefForName(name: string) {
  return NAME_TO_HREF[name] ?? PLATFORM_REPORTS.find((platform) => platform.label === name)?.href ?? null;
}
