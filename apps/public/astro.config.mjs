import { defineConfig } from "astro/config";

// Builds for kironatomtellian.com. The GitHub Pages copy (built in GitHub Actions)
// keeps its old address under /website.
const pages = Boolean(process.env.GITHUB_ACTIONS);
export default defineConfig({
  output: "static",
  site: pages ? "https://kironatomtellian.github.io" : "https://kironatomtellian.com",
  base: pages ? "/website" : "/",
  trailingSlash: "never",
  build: {
    inlineStylesheets: "always",
    format: "file",
  },
  image: {
    service: { entrypoint: "astro/assets/services/sharp" },
  },
  vite: {
    build: {
      cssMinify: "esbuild",
    },
  },
});
