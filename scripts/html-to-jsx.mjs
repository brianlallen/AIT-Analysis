import fs from "node:fs";

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

const ATTR_MAP = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  autocomplete: "autoComplete",
  readonly: "readOnly",
  maxlength: "maxLength",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  colspan: "colSpan",
  rowspan: "rowSpan",
  "accept-charset": "acceptCharset",
  "http-equiv": "httpEquiv",
  crossorigin: "crossOrigin",
};

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&larr;/g, "←")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function cssToJsxStyle(style) {
  const entries = style
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const idx = part.indexOf(":");
      const prop = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      const camel = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return `${camel}: ${JSON.stringify(val)}`;
    });
  return `{{ ${entries.join(", ")} }}`;
}

function convertAttrs(raw) {
  const attrs = [];
  const re = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let match;
  while ((match = re.exec(raw))) {
    const name = match[1];
    const value = match[2] ?? match[3] ?? match[4];
    if (name === "style" && value != null) {
      attrs.push(`style=${cssToJsxStyle(decodeEntities(value))}`);
      continue;
    }
    const jsxName = ATTR_MAP[name] || name;
    if (value == null) {
      if (name === "hidden") attrs.push("hidden");
      else attrs.push(jsxName);
      continue;
    }
    attrs.push(`${jsxName}=${JSON.stringify(decodeEntities(value))}`);
  }
  return attrs.length ? " " + attrs.join(" ") : "";
}

export function htmlToJsx(html) {
  let out = "";
  const re = /<!--[\s\S]*?-->|<\/?([a-zA-Z][\w:-]*)([^>]*)\/?>|[^<]+/g;
  let match;
  while ((match = re.exec(html))) {
    const token = match[0];
    if (token.startsWith("<!--")) continue;
    if (token.startsWith("</")) {
      out += `</${match[1]}>`;
      continue;
    }
    if (token.startsWith("<")) {
      const tag = match[1];
      const rawAttrs = match[2] || "";
      const selfClosing = token.endsWith("/>") || VOID.has(tag.toLowerCase());
      const attrs = convertAttrs(rawAttrs.replace(/\/\s*$/, ""));
      out += selfClosing ? `<${tag}${attrs} />` : `<${tag}${attrs}>`;
      continue;
    }
    out += decodeEntities(token)
      .replace(/{/g, "&#123;")
      .replace(/}/g, "&#125;");
  }
  return out;
}

export function extractStyle(html) {
  const match = html.match(/<style>([\s\S]*?)<\/style>/);
  return match ? match[1].trim() + "\n" : "";
}

export function extractBodyInner(html) {
  const match = html.match(/<body>([\s\S]*?)<\/body>/);
  if (!match) throw new Error("No body found");
  return match[1].replace(/<script[\s\S]*?<\/script>/g, "").trim();
}

export function extractJsonData(html) {
  const match = html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error("No data script found");
  return JSON.parse(match[1]);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2];
  const html = fs.readFileSync(file, "utf8");
  process.stdout.write(htmlToJsx(extractBodyInner(html)));
}
