import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

function decode(value) {
  return value
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&larr;/g, "←");
}

function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function extractLinks(html) {
  const links = [];
  const re = /<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let match;
  while ((match = re.exec(html))) {
    links.push({ href: decode(match[1]), label: stripTags(match[2]) });
  }
  return links;
}

function cellParts(html) {
  const parts = [];
  const re = /<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>|([^<]+)/g;
  let match;
  while ((match = re.exec(html))) {
    if (match[1]) {
      parts.push({ type: "link", href: decode(match[1]), label: stripTags(match[2]) });
    } else if (match[3]) {
      const value = decode(match[3]);
      if (value) parts.push({ type: "text", value });
    }
  }
  return parts;
}

function cellContent(html) {
  const links = extractLinks(html);
  const text = stripTags(html);
  const parts = cellParts(html);
  if (!links.length) return { text, parts };
  return { text, links, parts };
}

function parseTable(tableHtml) {
  const headers = [...tableHtml.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => stripTags(m[1]));
  const rows = [...tableHtml.matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
    .map((m) => m[1])
    .filter((row) => row.includes("<td"))
    .map((row) => [...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((cell) => cellContent(cell[1])));
  return { headers, rows };
}

function tablesIn(html) {
  return [...html.matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => parseTable(m[0]));
}

function section(html, id) {
  const re = new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`);
  const match = html.match(re);
  if (!match) throw new Error(`Missing section ${id}`);
  return match[0];
}

function listItems(html) {
  return [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1]));
}

const indexHtml = fs.readFileSync(path.join(root, "legacy/index.html"), "utf8");
const comparisonHtml = fs.readFileSync(path.join(root, "legacy/comparison.html"), "utf8");

const directory = {
  title: "US-headquartered AI training platforms, with California extracted",
  summary:
    "A verified directory of 36 active AI training, RLHF, expert-data, annotation and evaluation platforms headquartered in the United States, with the 26 California-headquartered platforms listed separately. Researched December 21, 2026.",
  overview: {
    intro:
      "This directory lists AI training platforms whose corporate headquarters is in the United States: companies that supply RLHF and preference data, post-training and expert data, human-in-the-loop annotation, evaluations and reinforcement-learning environments. Each headquarters was checked against company pages, SEC filings, LinkedIn company profiles and press coverage. California holds most of them: 26 of 36 (72%), and 20 of those are in San Francisco.",
    metrics: [
      { value: "36", label: "US-headquartered platforms verified" },
      { value: "26", label: "California-headquartered", detail: "72% of US total" },
      { value: "10", label: "Other US states", detail: "NY, NJ, MA, TX, WA" },
    ],
    chart: [
      { label: "California", count: 26, width: "100.0%", primary: true },
      { label: "New York", count: 4, width: "15.4%" },
      { label: "New Jersey", count: 1, width: "3.8%" },
      { label: "Massachusetts", count: 1, width: "3.8%" },
      { label: "Texas", count: 2, width: "7.7%" },
      { label: "Washington", count: 2, width: "7.7%" },
    ],
    scope:
      "Scope: only platforms that are active as of December 21, 2026 and whose US headquarters could be verified are counted. Closed, acquired or absorbed platforms and platforms headquartered outside the US are listed further down, with the reason.",
    toc: [
      { href: "#overview", label: "Overview and summary counts" },
      { href: "#california", label: "California-headquartered platforms" },
      { href: "#master", label: "Full US-headquartered list" },
      { href: "#noncal", label: "Non-California US platforms" },
      { href: "#inactive", label: "Not listed: closed, acquired or absorbed" },
      { href: "#nonus", label: "Excluded: headquarters outside the US" },
      { href: "#notes", label: "Notes on headquarters" },
      { href: "#refs", label: "Verified reference links" },
    ],
  },
  californiaCaption:
    "26 platforms. The five platforms from the earlier comparison come first, then the others, San Francisco before other California cities.",
  californiaCityNote:
    "By city: San Francisco 20; Mountain View 2 (Deccan AI, Bespoke Labs); San Jose 1 (iMerit); Sunnyvale 1 (Collinear AI); Santa Clara 1 (Deepen AI); San Francisco Bay Area 1 (Datasaur, exact city not stated).",
  masterCaption:
    "Use the switch to show all US platforms, only California, or only other US states. Filter by state, sort, or search. Click a column heading to sort by that column.",
  nonCaliforniaCaption: "10 platforms across five states.",
  nonCaliforniaSummary: listItems(section(indexHtml, "noncal")),
  inactive: tablesIn(section(indexHtml, "inactive"))[0].rows.map((row) => ({
    platform: row[0].text,
    whatHappened: row[1].text,
    counted: row[2].text,
  })),
  nonUs: tablesIn(section(indexHtml, "nonus"))[0].rows.map((row) => ({
    platform: row[0].text,
    headquarters: row[1].text,
    website: row[2].links?.[0] ?? { label: row[2].text, href: "" },
  })),
  notes: listItems(section(indexHtml, "notes")),
  references: [...section(indexHtml, "refs").matchAll(/<a class="ref" href="([^"]+)"[^>]*>\s*<span class="ref-title">([\s\S]*?)<\/span>\s*<span class="ref-meta">([\s\S]*?)<\/span>/g)].map(
    (m) => ({
      href: decode(m[1]),
      title: decode(m[2]),
      meta: decode(m[3]),
    }),
  ),
  footer: "Researched December 21, 2026. Official websites were checked for working responses on that date.",
};

function comparisonSection(id) {
  const re = new RegExp(`<h2 id="${id}">([\\s\\S]*?)<\\/h2>([\\s\\S]*?)(?=<h2 id=|<section class="platform"|$)`);
  const match = comparisonHtml.match(re);
  if (!match) throw new Error(`Missing comparison heading ${id}`);
  return { title: stripTags(match[1]), body: match[2] };
}

const glance = tablesIn(comparisonHtml).find((table) => table.headers[0] === "Platform" && table.headers.includes("CEO"));
const strategic = tablesIn(comparisonHtml).find((table) => table.headers.includes("Expert sourcing model"));
const changes = tablesIn(comparisonHtml).find((table) => table.headers[0] === "Area");
const refs = tablesIn(comparisonHtml).find((table) => table.headers[0] === "#");

const platformIds = ["handshake", "mercor", "afterquery", "scale", "surge"];
const platforms = platformIds.map((id) => {
  const block = comparisonSection(id);
  const props = tablesIn(block.body)[0];
  const strategy = listItems(block.body);
  return {
    id,
    title: block.title,
    properties: props.rows.map((row) => ({
      label: row[0].text,
      value: row[1].text,
      parts: row[1].parts ?? [{ type: "text", value: row[1].text }],
    })),
    strategy,
  };
});

const comparison = {
  title: "AI training data platforms comparison",
  heading: "AI training data platforms",
  names: "Handshake, Mercor, AfterQuery, Scale\u00a0AI, Surge\u00a0AI",
  subtitle:
    "Company profiles for five platforms that supply human expert data, evaluations and reinforcement-learning environments to AI labs.",
  meta: "Comparison report · Researched December 21, 2026",
  overview: [
    "All five companies sell expert human judgment to frontier AI labs: supervised fine-tuning (SFT) data, reinforcement learning from human feedback (RLHF), evaluations, and increasingly reinforcement-learning (RL) environments for agents. They differ in where their experts come from. Handshake draws on its university career network, Mercor runs a large contractor marketplace screened by AI interviews, AfterQuery positions itself as a research lab with in-house validation tooling, Scale AI runs the Outlier and Remotasks contributor platforms, and Surge AI recruits through its DataAnnotation subsidiary and has stayed bootstrapped.",
    "One leadership change stands out in 2026: Scale AI replaced interim CEO Jason Droege with Francis deSouza, former Google Cloud COO, effective August 10, 2026.",
  ],
  toc: [
    { href: "#glance", label: "At a glance" },
    { href: "#handshake", label: "Handshake (Handshake AI)" },
    { href: "#mercor", label: "Mercor" },
    { href: "#afterquery", label: "AfterQuery" },
    { href: "#scale", label: "Scale AI (Outlier, Remotasks)" },
    { href: "#surge", label: "Surge AI (DataAnnotation)" },
    { href: "#strategic", label: "Strategic comparison" },
    { href: "#changes", label: "Key changes in 2026" },
    { href: "#caveats", label: "Caveats" },
    { href: "#refs", label: "References" },
  ],
  glance: glance.rows.map((row) => ({
    platform: row[0].text,
    sites: row[1].links ?? [],
    headquarters: row[2].text,
    ceo: row[3].text,
    founded: row[4].text,
    employees: row[5].text,
  })),
  platforms,
  strategic: {
    rows: strategic.rows.map((row) => ({
      platform: row[0].text,
      sourcing: row[1].text,
      differentiator: row[2].text,
      valuation: row[3].text,
      shift: row[4].text,
    })),
    summary:
      "Mercor and Handshake compete on the size of their expert networks. AfterQuery and Surge compete on data quality and research credibility. Scale AI is the only one moving decisively into enterprise and government AI applications, and the only one partly owned by a major lab's parent (Meta).",
  },
  changes: changes.rows.map((row) => ({
    area: row[0].text,
    detail: row[1].text,
  })),
  caveats: {
    calloutLead: "Headcount figures are inconsistent across sources.",
    callout:
      "Profile-based trackers such as Crustdata count LinkedIn profiles that list a company, which appears to include contractors. For example, Crustdata shows about 11,900 for Handshake and about 11,100 for Mercor. This report uses company-reported or press-reported full-time figures where available and labels estimates.",
    items: listItems(comparisonHtml.match(/<h2 id="caveats">[\s\S]*?<h2 id="refs">/)[0]),
  },
  references: refs.rows.map((row) => ({
    number: row[0].text,
    title: row[1].text,
    source: row[2].text,
    date: row[3].text,
    href: row[4].links?.[0]?.href ?? row[4].text,
    label: row[4].text,
  })),
  footer:
    "Researched December 21, 2026. Figures are as reported by the cited sources on the dates given. Links were checked on December 21, 2026.",
};

function writeTs(file, exportName, value) {
  fs.writeFileSync(
    path.join(root, file),
    `export const ${exportName} = ${JSON.stringify(value, null, 2)} as const;\n`,
  );
}

writeTs("lib/directoryContent.ts", "directoryContent", directory);
writeTs("lib/comparisonContent.ts", "comparisonContent", comparison);

console.log("directory refs", directory.references.length);
console.log("inactive", directory.inactive.length);
console.log("nonUs", directory.nonUs.length);
console.log("notes", directory.notes.length);
console.log("comparison platforms", comparison.platforms.length);
console.log("comparison refs", comparison.references.length);
console.log("glance", comparison.glance.length);
console.log("caveats", comparison.caveats.items.length);
for (const platform of comparison.platforms) {
  console.log(platform.id, platform.properties.length, platform.strategy.length, platform.properties.map((p) => p.label).join(", "));
}
