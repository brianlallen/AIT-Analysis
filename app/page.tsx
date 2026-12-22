import type { Metadata } from "next";
import { BulletList } from "@/components/BulletList";
import { DataTable } from "@/components/DataTable";
import { DirectoryTable } from "@/components/DirectoryTable";
import { MetricCards } from "@/components/MetricCards";
import { PageFooter } from "@/components/PageFooter";
import { RefCards } from "@/components/RefCards";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";
import { SiteLinks } from "@/components/SiteLinks";
import { StateBarChart } from "@/components/StateBarChart";
import { TabView } from "@/components/TabView";
import { Toc } from "@/components/Toc";
import { directoryContent } from "@/lib/directoryContent";
import { directoryData } from "@/lib/platforms";

export const metadata: Metadata = {
  title: directoryContent.title,
};

export default function Page() {
  return (
    <SiteShell current="directory">
      <SiteHeader
        eyebrow="US AI training platforms"
        title={directoryContent.title}
        subtitle={directoryContent.summary}
      />
      <main>
        <TabView
          label="Directory sections"
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: (
                <Section id="overview" title="Overview and summary counts">
                  <p>{directoryContent.overview.intro}</p>
                  <MetricCards metrics={directoryContent.overview.metrics} />
                  <StateBarChart bars={directoryContent.overview.chart} />
                  <p>{directoryContent.overview.scope}</p>
                  <Toc items={directoryContent.overview.toc} />
                  <p className="cmp-link">
                    Also available: the <a href="/comparison">AI training data platforms comparison</a> covering Handshake,
                    Mercor, AfterQuery, Scale AI (Outlier, Remotasks) and Surge AI (DataAnnotation): websites, headquarters, CEO,
                    founding year, employees, strategy and references.
                  </p>
                </Section>
              ),
            },
            {
              id: "california",
              label: "California",
              content: (
                <Section
                  id="california"
                  title="California-headquartered AI training platforms (extracted separately)"
                  caption={directoryContent.californiaCaption}
                >
                  <DataTable
                    headers={["#", "Platform (sub-platforms)", "Official website", "California city", "Founded", "Core focus / model"]}
                    rows={directoryData.ca.map((platform, index) => [
                      index + 1,
                      platform.name,
                      <SiteLinks key={platform.name} sites={platform.sites} />,
                      platform.city,
                      platform.founded,
                      platform.focus,
                    ])}
                  />
                  <p>{directoryContent.californiaCityNote}</p>
                </Section>
              ),
            },
            {
              id: "all-us",
              label: "All US platforms",
              content: (
                <Section id="master" title="Full US-headquartered AI training platforms list" caption={directoryContent.masterCaption}>
                  <DirectoryTable />
                </Section>
              ),
            },
            {
              id: "other-us",
              label: "Other US states",
              content: (
                <Section id="noncal" title="Non-California US platforms breakdown" caption={directoryContent.nonCaliforniaCaption}>
                  <DataTable
                    headers={["State", "Platform", "HQ city", "Website", "Founded", "Core focus / model"]}
                    rows={directoryData.other.map((platform) => [
                      directoryData.stateNames[platform.state],
                      platform.name,
                      platform.city,
                      <SiteLinks key={platform.name} sites={platform.sites} />,
                      platform.founded,
                      platform.focus,
                    ])}
                  />
                  <BulletList items={directoryContent.nonCaliforniaSummary} />
                </Section>
              ),
            },
            {
              id: "notes",
              label: "Notes & references",
              content: (
                <>
                  <Section id="inactive" title="Not listed: closed, acquired or absorbed">
                    <DataTable
                      headers={["Platform", "What happened", "Counted?"]}
                      rows={directoryContent.inactive.map((row) => [row.platform, row.whatHappened, row.counted])}
                    />
                  </Section>
                  <Section id="nonus" title="Excluded: headquarters outside the US">
                    <DataTable
                      headers={["Platform", "Headquarters", "Website"]}
                      rows={directoryContent.nonUs.map((row) => [
                        row.platform,
                        row.headquarters,
                        <SiteLinks key={row.platform} sites={[row.website]} />,
                      ])}
                    />
                  </Section>
                  <Section id="notes" title="Notes on headquarters">
                    <BulletList items={directoryContent.notes} />
                  </Section>
                  <Section id="refs" title="Verified reference links">
                    <RefCards items={directoryContent.references} />
                  </Section>
                  <PageFooter>{directoryContent.footer}</PageFooter>
                </>
              ),
            },
          ]}
        />
      </main>
    </SiteShell>
  );
}
