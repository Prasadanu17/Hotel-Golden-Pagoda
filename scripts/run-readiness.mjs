import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const routes = ["/", "/explore/gangtok", "/explore/mangan", "/explore/namchi", "/explore/gyalshing", "/explore/pakyong", "/explore/soreng"];
// Keep the recorded baseline intact; write repeat runs to a separate directory.
const root = "reports/readiness-verified";
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
mkdirSync(root, { recursive: true });
const metrics = ["performance", "accessibility", "best-practices", "seo", "largest-contentful-paint", "first-contentful-paint", "total-blocking-time", "cumulative-layout-shift", "speed-index", "total-byte-weight", "resource-summary"];
const get = (obj, key) => obj.audits?.[key]?.numericValue ?? obj.categories?.[key]?.score;
const profiles = {
  mobile: {
    formFactor: "mobile",
    screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
    emulatedUserAgent: "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Mobile Safari/537.36",
    throttling: { rttMs: 150, throughputKbps: 1638.4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675, cpuSlowdownMultiplier: 4 },
  },
  desktop: {
    formFactor: "desktop",
    screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
    emulatedUserAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36",
    throttling: { rttMs: 40, throughputKbps: 10240, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0, cpuSlowdownMultiplier: 1 },
  },
};
const results = [];
for (const [form, profile] of Object.entries(profiles)) {
  for (const route of routes) {
    for (let run = 1; run <= (form === "desktop" && route.endsWith("/gyalshing") ? 5 : 3); run++) {
      const slug = route === "/" ? "home" : route.split("/").at(-1);
      const output = join(root, `${slug}-${form}-${run}.json`);
      const chrome = await launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage"] });
      try {
        const { lhr } = await lighthouse(`http://127.0.0.1:4173${route}`, {
          port: chrome.port,
          output: "json",
          logLevel: "error",
          onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
          throttlingMethod: "simulate",
          ...profile,
        });
        const summary = {
          form,
          route,
          run,
          scores: Object.fromEntries(["performance", "accessibility", "best-practices", "seo"].map(key => [key, lhr.categories[key]?.score == null ? null : Math.round(lhr.categories[key].score * 100)])),
          metrics: Object.fromEntries(metrics.slice(4, 10).map(key => [key, get(lhr, key)])),
          imageTransferBytes: (lhr.audits["resource-summary"]?.details?.items || []).filter(item => item.resourceType === "image").reduce((sum, item) => sum + (item.transferSize || 0), 0),
          requests: lhr.audits["network-requests"]?.details?.items?.length ?? null,
        };
        writeFileSync(output, JSON.stringify(lhr, null, 2));
        results.push(summary);
        console.log(`DONE ${form} ${route} ${run}: perf=${summary.scores.performance} LCP=${Math.round(summary.metrics["largest-contentful-paint"] || 0)}ms CLS=${(summary.metrics["cumulative-layout-shift"] || 0).toFixed(3)} image=${summary.imageTransferBytes}`);
      } catch (error) {
        console.error(`FAIL ${form} ${route} run ${run}: ${error.stack || error.message}`);
        process.exitCode = 1;
      } finally {
        await chrome.kill();
      }
    }
  }
}

const median = values => {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
};
const report = { runs: results, medians: {} };
for (const form of Object.keys(profiles)) {
  for (const route of routes) {
    const runs = results.filter(item => item.form === form && item.route === route);
    report.medians[`${form} ${route}`] = {
      runs: runs.length,
      scores: Object.fromEntries(["performance", "accessibility", "best-practices", "seo"].map(key => [key, median(runs.map(item => item.scores[key]))])),
      metrics: Object.fromEntries(metrics.slice(4, 10).map(key => [key, median(runs.map(item => item.metrics[key]))])),
      imageTransferBytes: median(runs.map(item => item.imageTransferBytes)),
      requests: median(runs.map(item => item.requests)),
    };
  }
}
writeFileSync(resolve(root, "summary.json"), `${JSON.stringify(report, null, 2)}\n`);
