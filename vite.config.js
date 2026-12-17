import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";

const publicRoot = resolve("public");
const omitConvertedSource = (file) => {
  const extension = extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(extension)) return false;
  const stem = file.slice(0, -extension.length);
  return [400, 800, 1200, 1920].some(width => existsSync(join(publicRoot, `${stem}-${width}.webp`)));
};

export default defineConfig({
  publicDir: "public",
  plugins: [react(), {
    name: "optimized-public-assets",
    apply: "build",
    enforce: "post",
    generateBundle() {
      const add = dir => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const absolute = join(dir, entry.name);
          if (entry.isDirectory()) add(absolute);
          else {
            const path = relative(publicRoot, absolute).split(sep).join("/");
            if (omitConvertedSource(path)) continue;
            this.emitFile({ type: "asset", fileName: path, source: readFileSync(absolute) });
          }
        }
      };
      add(publicRoot);
    },
  }],
  build: {
    copyPublicDir: false,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
