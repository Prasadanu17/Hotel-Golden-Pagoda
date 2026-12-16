import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const publicDir = join(root, "public");
const backupDir = join(root, "image-originals-backup");
const reportDir = join(root, "reports");
const widths = [400, 800, 1200, 1920];
const images = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(jpe?g|png)$/i.test(name)) images.push(path);
  }
}
walk(publicDir);
mkdirSync(backupDir, { recursive: true });
const rows = [];
for (const input of images) {
  const rel = relative(publicDir, input);
  const backup = join(backupDir, rel);
  mkdirSync(dirname(backup), { recursive: true });
  if (!existsSync(backup)) cpSync(input, backup);
  const probe = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=s=x:p=0", input], { encoding: "utf8" }).trim();
  const [width, height] = probe.split("x").map(Number);
  const base = input.slice(0, input.length - extname(input).length);
  const variants = [];
  for (const targetWidth of widths) {
    if (targetWidth > width) continue;
    const output = `${base}-${targetWidth}.webp`;
    if (!existsSync(output)) {
      execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-i", input, "-frames:v", "1", "-vf", `scale='min(${targetWidth},iw)':-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "84", "-compression_level", "6", "-preset", "photo", output], { stdio: "inherit" });
    }
    variants.push({ width: Math.min(targetWidth, width), path: `/${relative(publicDir, output).replaceAll("\\", "/")}`, bytes: statSync(output).size });
  }
  rows.push({ source: `/${rel.replaceAll("\\", "/")}`, originalBytes: statSync(input).size, width, height, variants, smallest: variants[0]?.bytes ?? null });
}
mkdirSync(reportDir, { recursive: true });
const report = { scannedJpegPng: images.length, generatedResponsiveFiles: rows.reduce((sum, row) => sum + row.variants.length, 0), originalsBackedUp: true, rows };
writeFileSync(join(reportDir, "image-optimization.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(`Processed ${images.length} source images; generated ${report.generatedResponsiveFiles} WebP variants.`);
