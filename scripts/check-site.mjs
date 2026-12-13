// Checks the built site in /out:
//  • every internal link, image and #anchor points to something that exists
//  • every page has a <title>, a meta description (unique), Open Graph tags and exactly one <h1>
//  • every visible <img> has alt text
//  • with --overflow: opens each page in headless Chrome/Edge at 360 px wide and fails if it scrolls sideways
// Usage: npm run build && npm run check            (or: node scripts/check-site.mjs --overflow)
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
if (!fs.existsSync(out)) {
  console.error("No /out folder. Run `npm run build` first.");
  process.exit(1);
}

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const htmlFiles = walk(out).filter((f) => f.endsWith(".html") && !/[\\/]_next[\\/]/.test(f));
const urlOf = (f) => "/" + path.relative(out, f).replace(/\\/g, "/").replace(/index\.html$/, "");
const pages = new Map(htmlFiles.map((f) => [urlOf(f), fs.readFileSync(f, "utf8")]));

function resolve(p) {
  const clean = decodeURIComponent(p.split("#")[0].split("?")[0]);
  const fp = path.join(out, clean);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) return clean;
  if (fs.existsSync(path.join(fp, "index.html"))) return clean.endsWith("/") ? clean : clean + "/";
  return null;
}
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const errors = [];
const descs = new Map();
let linkCount = 0;
for (const [url, html] of pages) {
  if (url.includes("404") || url.includes("not-found")) continue;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) errors.push(`${url}: missing <title>`);
  if (!desc) errors.push(`${url}: missing meta description`);
  else if (descs.has(desc)) errors.push(`${url}: same description as ${descs.get(desc)}`);
  else descs.set(desc, url);
  if (!/property="og:title"/.test(html)) errors.push(`${url}: missing og:title`);
  if (!/rel="canonical"/.test(html)) errors.push(`${url}: missing canonical`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${url}: has ${h1} <h1>`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(m[0]) && !/aria-hidden="true"/.test(m[0])) errors.push(`${url}: <img> without alt: ${m[0].slice(0, 80)}`);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const link = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:|data:)/.test(link) || link.startsWith("/_next/")) continue;
    linkCount++;
    if (link.startsWith("#")) {
      if (link.length > 1 && !ids(html).has(link.slice(1))) errors.push(`${url}: broken anchor ${link}`);
      continue;
    }
    const target = resolve(link.startsWith("/") ? link : path.posix.join(url, link));
    if (!target) { errors.push(`${url}: broken link ${link}`); continue; }
    const hash = link.split("#")[1];
    if (hash && pages.has(target) && !ids(pages.get(target)).has(hash)) errors.push(`${url}: broken anchor ${link}`);
  }
}

console.log(`Checked ${pages.size} HTML files, ${linkCount} internal links/images.`);
for (const f of ["sitemap.xml", "robots.txt", "og-image.png", "favicon.svg"]) if (!fs.existsSync(path.join(out, f))) errors.push(`missing /${f}`);

// ── Optional: sideways scroll check at 360 px
if (process.argv.includes("--overflow")) {
  const browsers = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const exe = browsers.find((b) => fs.existsSync(b));
  if (!exe) errors.push("No Chrome/Edge found for --overflow (set CHROME_PATH)");
  else {
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml", ".txt": "text/plain", ".xml": "application/xml" };
    const server = http.createServer((req, res) => {
      const r = resolve(req.url) ;
      let f = r ? path.join(out, r) : null;
      if (f && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
      if (!f || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    }).listen(0);
    const port = server.address().port;
    const profile = fs.mkdtempSync(path.join(root, ".chrome-"));
    const chrome = spawn(exe, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-gpu", "--window-size=360,800", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
    const wsUrl = await new Promise((res, rej) => {
      let buf = "";
      chrome.stderr.on("data", (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) res(m[0]); });
      setTimeout(() => rej(new Error("Chrome did not start")), 20000);
    });
    const ver = await (await fetch(wsUrl.replace("ws://", "http://").replace(/\/devtools.*/, "/json/list"))).json();
    const ws = new WebSocket(ver.find((t) => t.type === "page").webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener("open", r));
    let id = 0;
    const pending = new Map();
    const loadWaiters = [];
    ws.addEventListener("message", (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
      if (msg.method === "Page.loadEventFired") loadWaiters.splice(0).forEach((f) => f());
    });
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 800, deviceScaleFactor: 2, mobile: true });
    let checked = 0;
    for (const url of pages.keys()) {
      if (url.includes("not-found") || url.includes("404")) continue;
      const loaded = new Promise((r) => loadWaiters.push(r));
      await send("Page.navigate", { url: `http://localhost:${port}${url}` });
      await loaded;
      await new Promise((r) => setTimeout(r, 150));
      const r = await send("Runtime.evaluate", {
        returnByValue: true,
        expression: `(() => { const w = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.width && b.right > w + 1 && !(el.parentElement && el.parentElement.closest('[data-clip]')); }).slice(0,3).map(el => el.tagName + '.' + el.className); return { sw: document.documentElement.scrollWidth, w, bad, small: [...document.querySelectorAll('a,button,input,summary,textarea')].filter(el => { const b = el.getBoundingClientRect(); return b.width && b.height && b.height < 24 && !el.closest('p,li:not(.guide-item),td,figcaption,.crumbs,.footer-contact,.contact-lines'); }).slice(0,3).map(el => el.outerHTML.slice(0,90)) }; })()`,
      });
      const v = r.result.result.value;
      if (v.sw > v.w || v.bad.length) errors.push(`${url}: sideways scroll at 360px (scrollWidth ${v.sw} > ${v.w}) ${v.bad.join(", ")}`);
      if (v.small.length) errors.push(`${url}: small tap target(s): ${v.small.join(" | ")}`);
      checked++;
    }
    console.log(`Overflow check: ${checked} pages at 360 px.`);
    ws.close();
    chrome.kill();
    server.close();
    setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* Windows may still hold the temp folder; .gitignore covers it */ } }, 500);
  }
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} problem(s):\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exitCode = 1;
} else {
  console.log("✓ All checks passed.");
}
