import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const urls = new Set();
const layout = readFileSync("app/layout.tsx", "utf8");
const origin = layout.match(/const SITE_URL\s*=\s*["']([^"']+)/)[1];

for (const dir of ["app", "components", "content"]) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!/\.(?:[jt]sx?|mdx?|json|html)$/.test(file)) continue;
    const source = readFileSync(join(dir, file), "utf8");
    for (const [url] of source.matchAll(/https?:\/\/[^\s"'`<>\)]+/g)) {
      if (!url.includes("${")) urls.add(url);
    }

    // OpenSource.tsx builds PR links from records in the merged and open lists.
    for (const [, repo, number] of source.matchAll(/repo:\s*["']([^"']+)["'],\s*number:\s*(\d+)/g)) {
      urls.add(`https://github.com/${repo}/pull/${number}`);
    }
    for (const [, path] of source.matchAll(/["'](\/[^"']+\.pdf)["']/gi)) {
      urls.add(new URL(path, origin).href);
    }
  }
}

let warnings = 0;
for (const url of [...urls].sort()) {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    if (response.ok) {
      console.log(response.status, url);
      continue;
    }
    const location = response.headers.get("location");
    console.warn(`::warning::${response.status} ${url}${location ? " -> " + location : ""}`);
  } catch (error) {
    console.warn(`::warning::${url} ${error.cause?.message ?? error.message}`);
  }
  warnings++;
}
console.log(`Checked ${urls.size} URLs, ${warnings} warnings`);
