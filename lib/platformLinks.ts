import { PLATFORM_ORDER, platformHref } from "@/lib/platformCatalog";

const NAME_TO_HREF = new Map<string, string>();
for (const platform of PLATFORM_ORDER) {
  for (const name of platform.names) NAME_TO_HREF.set(name, platformHref(platform.id));
}

export function platformHrefForName(name: string) {
  return NAME_TO_HREF.get(name) ?? null;
}
