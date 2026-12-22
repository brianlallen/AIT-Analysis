import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BulletList } from "@/components/BulletList";
import { ComparisonProfile } from "@/components/ComparisonProfile";
import { DataTable } from "@/components/DataTable";
import { PlatformPager } from "@/components/PlatformPager";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLinks } from "@/components/SiteLinks";
import { TabView } from "@/components/TabView";
import { getPlatformReport, isPlatformId, PLATFORM_REPORTS } from "@/lib/platformReports";

type PlatformPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PLATFORM_REPORTS.map((platform) => ({ id: platform.id }));
}

export async function generateMetadata({ params }: PlatformPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = getPlatformReport(id);
  return { title: data?.report.title ?? "Platform report" };
}

export default async function PlatformPage({ params }: PlatformPageProps) {
  const { id } = await params;
  if (!isPlatformId(id)) notFound();
  const data = getPlatformReport(id);
  if (!data) notFound();

  const { report, profile, glance, strategic, references } = data;
  const pager = <PlatformPager id={report.id} />;

  return (
    <TabView
      current={report.id}
      mainClassName="cmp"
      header={
        <SiteHeader
          eyebrow="All platforms - US"
          title={report.label}
          subtitle={report.subtitle}
          meta={report.meta}
        />
      }
      label={`${report.label} sections`}
      tabs={[
        {
          id: "profile",
          label: "Profile",
          content: (
            <>
              <ComparisonProfile profile={profile} heading={report.label} />
              {pager}
            </>
          ),
        },
        {
          id: "glance",
          label: "At a glance",
          content: (
            <>
              <Section className="glancewrap" headingId="glance" title="At a glance">
                <DataTable
                  className="glance"
                  headers={["Platform", "Official site(s)", "Headquarters", "CEO", "Founded", "Employees / network"]}
                  rows={[[
                    glance.platform,
                    <SiteLinks key={glance.platform} sites={glance.sites} newTab={false} />,
                    glance.headquarters,
                    glance.ceo,
                    glance.founded,
                    glance.employees,
                  ]]}
                />
              </Section>
              {pager}
            </>
          ),
        },
        {
          id: "strategy",
          label: "Strategy",
          content: (
            <>
              <Section className="platform" headingId="strategy" title="Strategy">
                <BulletList items={profile.strategy} />
              </Section>
              {strategic ? (
                <Section className="platform" headingId="strategic" title="Strategic comparison">
                  <DataTable
                    className="strat"
                    headers={["Platform", "Expert sourcing model", "Main differentiator", "Latest reported valuation", "Recent strategic shift"]}
                    rows={[[
                      strategic.platform,
                      strategic.sourcing,
                      strategic.differentiator,
                      strategic.valuation,
                      strategic.shift,
                    ]]}
                  />
                </Section>
              ) : null}
              {pager}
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
                rows={references.map((row) => [
                  row.number,
                  row.title,
                  row.source,
                  row.date,
                  <a key={row.number} href={row.href}>
                    {row.label}
                  </a>,
                ])}
              />
              <p className="footer-note">{report.footer}</p>
              {pager}
              <p className="backlink">
                <a href="/comparison">← Back to the Strategic comparison</a>
              </p>
            </Section>
          ),
        },
      ]}
    />
  );
}
