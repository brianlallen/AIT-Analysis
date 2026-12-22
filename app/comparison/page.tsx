import type { Metadata } from "next";
import { BulletList } from "@/components/BulletList";
import { CompanySwitcher } from "@/components/CompanySwitcher";
import { DataTable } from "@/components/DataTable";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";
import { SiteLinks } from "@/components/SiteLinks";
import { TabView } from "@/components/TabView";
import { Toc } from "@/components/Toc";
import { comparisonContent } from "@/lib/comparisonContent";

export const metadata: Metadata = {
  title: comparisonContent.title,
};

export default function Page() {
  return (
    <SiteShell current="comparison">
      <SiteHeader
        eyebrow="Five-platform comparison"
        title={comparisonContent.heading}
        subtitle={comparisonContent.subtitle}
        meta={`${comparisonContent.names} · ${comparisonContent.meta}`}
      />
      <main className="cmp">
        <TabView
          label="Comparison sections"
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: (
                <Section headingId="overview" title="Overview">
                  {comparisonContent.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <h3>Contents</h3>
                  <Toc items={comparisonContent.toc} />
                </Section>
              ),
            },
            {
              id: "glance",
              label: "At a glance",
              content: (
                <Section className="glancewrap" headingId="glance" title="At a glance">
                  <DataTable
                    className="glance"
                    headers={["Platform", "Official site(s)", "Headquarters", "CEO", "Founded", "Employees / network"]}
                    rows={comparisonContent.glance.map((row) => [
                      row.platform,
                      <SiteLinks key={row.platform} sites={row.sites} newTab={false} />,
                      row.headquarters,
                      row.ceo,
                      row.founded,
                      row.employees,
                    ])}
                  />
                </Section>
              ),
            },
            {
              id: "companies",
              label: "Companies",
              content: <CompanySwitcher profiles={comparisonContent.platforms} />,
            },
            {
              id: "strategy",
              label: "Strategy",
              content: (
                <>
                  <Section className="platform" headingId="strategic" title="Strategic comparison">
                    <DataTable
                      className="strat"
                      headers={["Platform", "Expert sourcing model", "Main differentiator", "Latest reported valuation", "Recent strategic shift"]}
                      rows={comparisonContent.strategic.rows.map((row) => [
                        row.platform,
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
                  </Section>
                </>
              ),
            },
            {
              id: "references",
              label: "References",
              content: (
                <Section headingId="refs" title="References">
                  <DataTable
                    className="refs-table"
                    headers={["#", "Title", "Source", "Date", "Link"]}
                    cellClassNames={["num", undefined, undefined, undefined, "url"]}
                    rows={comparisonContent.references.map((row) => [
                      row.number,
                      row.title,
                      row.source,
                      row.date,
                      <a key={row.number} href={row.href}>
                        {row.label}
                      </a>,
                    ])}
                  />
                  <p className="footer-note">{comparisonContent.footer}</p>
                  <p className="backlink">
                    <a href="/">← Back to the US platforms directory</a>
                  </p>
                </Section>
              ),
            },
          ]}
        />
      </main>
    </SiteShell>
  );
}
