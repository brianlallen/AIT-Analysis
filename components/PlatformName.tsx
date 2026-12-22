import { platformHrefForName } from "@/lib/platformLinks";

export function PlatformName({ name }: { name: string }) {
  const href = platformHrefForName(name);
  if (!href) return name;
  return (
    <a className="platform-name" href={href}>
      {name}
    </a>
  );
}
