import { DataTable } from "@/components/DataTable";
import { RichText, type RichPart } from "@/components/RichText";

type Profile = {
  id: string;
  title: string;
  properties: readonly {
    label: string;
    parts: readonly RichPart[];
  }[];
  strategy: readonly string[];
};

export function ComparisonProfile({ profile, heading }: { profile: Profile; heading?: string }) {
  return (
    <section className="platform card">
      <h2 id={profile.id}>{heading ?? profile.title}</h2>
      <DataTable
        className="props"
        rowHeader
        rows={profile.properties.map((property) => [property.label, <RichText key={property.label} parts={property.parts} />])}
      />
    </section>
  );
}
