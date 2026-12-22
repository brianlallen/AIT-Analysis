import type { Metadata } from "next";
import { BulletList } from "@/components/BulletList";
import { DataTable } from "@/components/DataTable";
import { Section } from "@/components/Section";
import { PlatformName } from "@/components/PlatformName";
import { SiteHeader } from "@/components/SiteHeader";
import { TabView } from "@/components/TabView";
import { comparisonContent } from "@/lib/comparisonContent";

export const metadata: Metadata = {
  title: comparisonContent.title,
};

export default function Page() {
  return (
    <TabView
      current="comparison"
      mainClassName="cmp"
      header={
        <SiteHeader
          eyebrow="Strategic comparison"
          title={comparisonContent.heading}
          subtitle={comparisonContent.subtitle}
          meta={`${comparisonContent.names} · Strategic comparison · Researched December 21, 2026`}
        />
      }
      label="Strategic comparison"
      tabs={[
        {
          id: "strategy",
          label: "Strategy",
          content: (
            <>
              <Section headingId="overview" title="Overview">
                {comparisonContent.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Section>
              <Section className="platform" headingId="strategic" title="Strategic comparison">
                <DataTable
                  className="strat"
                  headers={["Platform", "Expert sourcing model", "Main differentiator", "Latest reported valuation", "Recent strategic shift"]}
                  rows={comparisonContent.strategic.rows.map((row) => [
                    <PlatformName key={row.platform} name={row.platform} />,
                    row.sourcing,
                    row.differentiator,
                    row.valuation,
                    row.shift,
                  ])}
                />
                <p>{comparisonContent.strategic.summary}</p>
              </Section>
              <Section className="changeswrap" headingId="changes" title="Key changes in 2026">
                <DataTable
                  className="changes"
                  headers={["Area", "What changed"]}
                  rows={comparisonContent.changes.map((row) => [<strong key={row.area}>{row.area}</strong>, row.detail])}
                />
              </Section>
              <Section headingId="caveats" title="Caveats">
                <div className="callout">
                  <strong>{comparisonContent.caveats.calloutLead}</strong> {comparisonContent.caveats.callout}
                </div>
                <BulletList items={comparisonContent.caveats.items} />
                <p className="backlink">
                  <a href="/">← Back to All platforms - US</a>
                </p>
              </Section>
            </>
          ),
        },
      ]}
    />
  );
}
