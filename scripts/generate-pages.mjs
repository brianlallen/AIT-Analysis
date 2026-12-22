import fs from "node:fs";
import path from "node:path";
import {
  extractBodyInner,
  extractJsonData,
  extractStyle,
  htmlToJsx,
} from "./html-to-jsx.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const indexHtml = fs.readFileSync(path.join(root, "legacy/index.html"), "utf8");
const comparisonHtml = fs.readFileSync(path.join(root, "legacy/comparison.html"), "utf8");

const styles = `${extractStyle(indexHtml)}\n${extractStyle(comparisonHtml)
  .split("\n")
  .filter((line) => !extractStyle(indexHtml).includes(line.trim()) || line.trim().startsWith(".cmp") || line.trim().startsWith("main.cmp") || line.trim().startsWith("h1 .names") || line.trim().startsWith(".subtitle") || line.trim().startsWith(".meta") || line.trim().startsWith(".backlink") || line.includes(".cmp") || line.includes("site-nav") || line.includes("backlink"))
  .join("\n")}`;

// Keep both stylesheets; later comparison rules override shared ones as in the original pages.
fs.writeFileSync(
  path.join(root, "app/globals.css"),
  `${extractStyle(indexHtml)}\n${extractStyle(comparisonHtml)}\n`,
);

const data = extractJsonData(indexHtml);
fs.writeFileSync(
  path.join(root, "lib/platforms.ts"),
  `export type SiteLink = [label: string, href: string];

export type Platform = {
  name: string;
  sites: SiteLink[];
  city: string;
  state: string;
  founded: string;
  focus: string;
};

export type DirectoryData = {
  ca: Platform[];
  other: Platform[];
  stateNames: Record<string, string>;
};

export const directoryData: DirectoryData = ${JSON.stringify(data, null, 2)};
`,
);

function rewriteLinks(jsx) {
  return jsx
    .replaceAll('href="index.html"', 'href="/"')
    .replaceAll('href="comparison.html"', 'href="/comparison"');
}

function wrapPage(title, inner, extraImport = "") {
  return `import type { Metadata } from "next";
${extraImport}
export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
};

export default function Page() {
  return (
    <>
${inner
  .split("\n")
  .map((line) => (line ? `      ${line}` : ""))
  .join("\n")}
    </>
  );
}
`;
}

let indexBody = extractBodyInner(indexHtml);
const masterStart = indexBody.indexOf('<section id="master">');
const masterEnd = indexBody.indexOf("</section>", masterStart) + "</section>".length;
if (masterStart < 0 || masterEnd < "</section>".length) {
  throw new Error("Could not find master section");
}
const masterJsx = `      <section id="master">
        <h2>Full US-headquartered AI training platforms list</h2>
        <p className="caption">Use the switch to show all US platforms, only California, or only other US states. Filter by state, sort, or search. Click a column heading to sort by that column.</p>
        <DirectoryTable />
      </section>`;

const before = rewriteLinks(htmlToJsx(indexBody.slice(0, masterStart)));
const after = rewriteLinks(htmlToJsx(indexBody.slice(masterEnd)));
const indexInner = `${before}\n${masterJsx}\n${after}`;

fs.writeFileSync(
  path.join(root, "app/page.tsx"),
  wrapPage(
    "US-headquartered AI training platforms, with California extracted",
    indexInner,
    'import { DirectoryTable } from "@/components/DirectoryTable";\n',
  ),
);

const comparisonInner = rewriteLinks(htmlToJsx(extractBodyInner(comparisonHtml)));
fs.writeFileSync(
  path.join(root, "app/comparison/page.tsx"),
  wrapPage("AI training data platforms comparison", comparisonInner),
);

console.log("Generated globals.css, platforms.ts, app/page.tsx, app/comparison/page.tsx");
