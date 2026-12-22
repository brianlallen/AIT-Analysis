import type { Metadata } from "next";
import { BulletList } from "@/components/BulletList";
import { ComparisonProfile } from "@/components/ComparisonProfile";
import { DataTable } from "@/components/DataTable";
import { Section } from "@/components/Section";
import { SiteLinks } from "@/components/SiteLinks";
import { SiteNav } from "@/components/SiteNav";
import { Toc } from "@/components/Toc";
import { comparisonContent } from "@/lib/comparisonContent";

export const metadata: Metadata = {
  title: comparisonContent.title,
};

export default function Page() {
  return (
    <main className="cmp">
      <SiteNav current="comparison" />
      <h1>
        {comparisonContent.heading}
        <br />
        <span className="names">{comparisonContent.names}</span>
      </h1>
      <p className="subtitle">{comparisonContent.subtitle}</p>
      <p className="meta">{comparisonContent.meta}</p>

      <h2 id="overview">Overview</h2>
      {comparisonContent.overview.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h3>Contents</h3>
      <Toc items={comparisonContent.toc} />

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

      {comparisonContent.platforms.map((profile) => (
        <ComparisonProfile key={profile.id} profile={profile} />
      ))}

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

        <Section className="changeswrap" headingId="changes" title="Key changes in 2026">
          <DataTable
            className="changes"
            headers={["Area", "What changed"]}
            rows={comparisonContent.changes.map((row) => [<strong key={row.area}>{row.area}</strong>, row.detail])}
          />
        </Section>
      </Section>

      <h2 id="caveats">Caveats</h2>
      <div className="callout">
        <strong>{comparisonContent.caveats.calloutLead}</strong> {comparisonContent.caveats.callout}
      </div>
      <BulletList items={comparisonContent.caveats.items} />

      <h2 id="refs">References</h2>
      <DataTable
        className="refs refs-table"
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
      <p className="backlink" style={{ marginTop: "18px" }}>
        <a href="/">← Back to the US platforms directory</a>
      </p>
    </main>
  );
}
