import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("site");
const forbiddenExtensions = new Set([".php", ".sql", ".sqlite", ".db", ".zip", ".bak", ".env"]);
const markers = [
  /vrtice-arquitetura\.local/i,
  /(?:href|src|action|href_matches)[^\n]{0,120}\/wp-admin\//i,
  /wp-login\.php|admin-post\.php|wp-config\.php|xmlrpc\.php/i,
  /wp-json/i,
  /dev-email@wpengine\.local|gabriel-dev/i
];
const files = [];
let checkedInternalReferences = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink in public artifact: ${full}`);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile()) files.push(full);
  }
}

await walk(root);
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  if (forbiddenExtensions.has(ext)) throw new Error(`Forbidden public file type: ${path.relative(root, file)}`);
  if ([".html", ".css", ".js", ".mjs", ".json", ".txt", ".xml", ".svg"].includes(ext)) {
    const content = await readFile(file, "utf8");
    for (const marker of markers) if (marker.test(content)) throw new Error(`Sensitive/admin marker in ${path.relative(root, file)}: ${marker}`);
    const publicURL = `https://gabrieljulio-dev.github.io/vertice-arquitetura-demo/${path.relative(root, file).replaceAll("\\", "/")}`;
    const rawRefs = ext === ".html"
      ? [...content.matchAll(/\b(?:href|src|poster|srcset|data-src|data-srcset)\s*=\s*(["'])(.*?)\1/gi)]
      : ext === ".css"
        ? [...content.matchAll(/url\(\s*(["']?)([^"')]+)["']?\s*\)/gi)]
        : [];
    for (const match of rawRefs) {
      const source = match[2].replaceAll("&amp;", "&").trim();
      const values = /srcset|data-srcset/i.test(match[0].slice(0, match[0].indexOf("="))) ? source.split(",").map(item => item.trim().split(/\s+/)[0]) : [source];
      for (const value of values) {
        if (!value || value.startsWith("#") || value.startsWith("data:") || value.startsWith("mailto:") || value.startsWith("tel:") || value.startsWith("javascript:")) continue;
        let url;
        try { url = new URL(value, publicURL); } catch { continue; }
        if (url.hostname !== "gabrieljulio-dev.github.io") continue;
        const prefix = "/vertice-arquitetura-demo";
        if (!url.pathname.startsWith(`${prefix}/`) && url.pathname !== `${prefix}/`) throw new Error(`Unprefixed internal URL in ${path.relative(root, file)}: ${value}`);
        let relative = decodeURIComponent(url.pathname.slice(prefix.length)).replace(/^\/+/, "");
        if (!relative || url.pathname.endsWith("/")) relative = `${relative}index.html`;
        const target = path.resolve(root, relative);
        if (!target.startsWith(`${root}${path.sep}`) && target !== path.join(root, "index.html")) throw new Error(`Unsafe internal URL in ${path.relative(root, file)}: ${value}`);
        try { if (!(await stat(target)).isFile()) throw new Error("not a file"); }
        catch { throw new Error(`Broken internal URL in ${path.relative(root, file)}: ${value}`); }
        checkedInternalReferences += 1;
      }
    }
  }
  const info = await stat(file);
  if (!info.size && path.basename(file) !== ".nojekyll") throw new Error(`Empty public file: ${path.relative(root, file)}`);
}
console.log(`PASS public artifact audit: ${files.length} files, ${checkedInternalReferences} internal references resolved, no server/database artifacts or local/admin markers.`);
