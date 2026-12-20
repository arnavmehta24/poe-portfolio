import { readFileSync, writeFileSync } from "node:fs";

const stamp = Date.now().toString(36);
const path = "docs/index.html";
const html = readFileSync(path, "utf8").replace(
  /(src|href)="(\/poe-portfolio\/assets\/[^"]+)"/g,
  `$1="$2?v=${stamp}"`,
);

writeFileSync(path, html);
console.log(`Cache-busted docs/index.html with v=${stamp}`);
