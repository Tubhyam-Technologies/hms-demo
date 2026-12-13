// Creates grey placeholder PNGs in /public/screenshots for every screenshot used on the site,
// plus /public/og-image.png. Existing files are NEVER overwritten, so your real screenshots are safe.
// Usage: npm run placeholders        (add --list to only print the file names)
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shotsDir = path.join(root, "public", "screenshots");

// 1. Find every screenshot referenced in content/ and app/
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : /\.(js|jsx)$/.test(d.name) ? [path.join(dir, d.name)] : []
  );
}
const shots = new Map();
for (const file of [...walk(path.join(root, "content")), ...walk(path.join(root, "app"))]) {
  const src = fs.readFileSync(file, "utf8");
  for (const m of src.matchAll(/file[=:]\s*"([a-z0-9-]+\.png)"[^\n]*?caption[=:]\s*"((?:[^"\\]|\\.)*)"[^\n]*?frame[=:]\s*"(\w+)"/g)) {
    shots.set(m[1], { caption: m[2].replace(/\\"/g, '"'), frame: m[3] });
  }
}

if (process.argv.includes("--list")) {
  for (const [f, s] of [...shots].sort()) console.log(`${f.padEnd(28)} ${s.frame.padEnd(7)} ${s.caption}`);
  process.exit(0);
}

// 2. Tiny PNG encoder
const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function canvas(w, h, bg) {
  const px = Buffer.alloc(w * h * 3);
  const rect = (x, y, rw, rh, [r, g, b]) => {
    for (let j = Math.max(0, y); j < Math.min(h, y + rh); j++)
      for (let i = Math.max(0, x); i < Math.min(w, x + rw); i++) {
        const o = (j * w + i) * 3;
        px[o] = r; px[o + 1] = g; px[o + 2] = b;
      }
  };
  rect(0, 0, w, h, bg);
  const png = () => {
    const raw = Buffer.alloc((w * 3 + 1) * h);
    for (let j = 0; j < h; j++) px.copy(raw, j * (w * 3 + 1) + 1, j * w * 3, (j + 1) * w * 3);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
    ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
    return Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk("IHDR", ihdr),
      chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
      chunk("IEND", Buffer.alloc(0)),
    ]);
  };
  return { rect, png };
}

// 3. Draw a neutral "app screen" wireframe
const G1 = [229, 231, 235], G2 = [209, 213, 219], G3 = [243, 244, 246], G4 = [190, 196, 205];
function drawPhone() {
  const W = 360, H = 780, c = canvas(W, H, G1);
  c.rect(0, 0, W, 64, G2);
  c.rect(16, 22, 120, 20, G4);
  let y = 84;
  for (let i = 0; i < 2; i++) { c.rect(16 + i * 168, y, 160, 90, G3); c.rect(28 + i * 168, y + 16, 80, 14, G2); c.rect(28 + i * 168, y + 44, 110, 26, G4); }
  y += 110;
  for (let i = 0; i < 7; i++) { c.rect(16, y, W - 32, 66, G3); c.rect(30, y + 16, 34, 34, G2); c.rect(78, y + 18, 160, 12, G4); c.rect(78, y + 38, 110, 10, G2); y += 78; }
  c.rect(0, H - 64, W, 64, G2);
  return c.png();
}
function drawLaptop() {
  const W = 1280, H = 800, c = canvas(W, H, G1);
  c.rect(0, 0, W, 64, G2);
  c.rect(24, 22, 180, 20, G4);
  c.rect(0, 64, 220, H - 64, G3);
  for (let i = 0; i < 9; i++) c.rect(24, 96 + i * 48, 150 - (i % 3) * 20, 16, G2);
  for (let i = 0; i < 4; i++) { c.rect(252 + i * 252, 96, 232, 110, G3); c.rect(272 + i * 252, 116, 100, 14, G2); c.rect(272 + i * 252, 148, 150, 30, G4); }
  c.rect(252, 232, 996, 520, G3);
  for (let r = 0; r < 9; r++) { c.rect(276, 256 + r * 54, 948, 1, G2); c.rect(276, 272 + r * 54, 220, 14, G4); c.rect(560, 272 + r * 54, 140, 14, G2); c.rect(780, 272 + r * 54, 120, 14, G2); c.rect(1040, 266 + r * 54, 120, 26, G2); }
  return c.png();
}
function drawOg() {
  const W = 1200, H = 630, c = canvas(W, H, [18, 60, 140]);
  c.rect(0, H - 120, W, 120, [12, 42, 99]);
  // stylised bed map
  const colors = [[21, 128, 61], [29, 78, 216], [126, 34, 206], [180, 83, 9], [185, 28, 28], [71, 85, 105]];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
    const x = 640 + i * 88, y = 130 + r * 110;
    c.rect(x, y, 72, 86, [255, 255, 255]);
    c.rect(x + 8, y + 8, 56, 70, colors[(i + r * 2) % 6]);
  }
  c.rect(90, 170, 420, 54, [255, 255, 255]);
  c.rect(90, 250, 340, 28, [219, 230, 248]);
  c.rect(90, 300, 300, 28, [219, 230, 248]);
  c.rect(90, 380, 220, 64, [194, 65, 12]);
  return c.png();
}

fs.mkdirSync(shotsDir, { recursive: true });
let made = 0;
for (const [file, s] of shots) {
  const out = path.join(shotsDir, file);
  if (fs.existsSync(out)) continue;
  fs.writeFileSync(out, s.frame === "laptop" ? drawLaptop() : drawPhone());
  made++;
}
const og = path.join(root, "public", "og-image.png");
if (!fs.existsSync(og)) { fs.writeFileSync(og, drawOg()); made++; }
console.log(`${shots.size} screenshots referenced; ${made} new placeholder file(s) created.`);
