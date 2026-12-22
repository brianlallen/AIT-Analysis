import { DataTable } from "@/components/DataTable";
import { RichText, type RichPart } from "@/components/RichText";
import { BulletList } from "@/components/BulletList";

type Profile = {
  id: string;
  title: string;
  properties: readonly {
    label: string;
    parts: readonly RichPart[];
  }[];
  strategy: readonly string[];
};

export function ComparisonProfile({ profile }: { profile: Profile }) {
  return (
    <section className="platform card">
      <h2 id={profile.id}>{profile.title}</h2>
      <DataTable
        className="props"
        rowHeader
        rows={profile.properties.map((property) => [property.label, <RichText key={property.label} parts={property.parts} />])}
      />
      <h3>Strategy</h3>
      <BulletList items={profile.strategy} />
    </section>
  );
}
