import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "personal-website",
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    compatibilityDate: "2026-11-01",
    compatibilityFlags: ["global_fetch_strictly_public"],
    assets: {
      notFoundHandling: "404-page",
    },
    env: {
      ASSETS: bindings.assets(),
    },
    observability: {
      enabled: true,
    },
  },
});
